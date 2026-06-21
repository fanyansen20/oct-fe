import axios, { AxiosResponse } from "axios";
import {
  IBlob,
  IFetch,
  IFetchOptions,
  IRawMeta,
  IPost,
  IRoute,
  AsyncFn,
} from "./common.interface";
import moment from "moment";
import { useEffect } from "react";
import { removeSession } from "pages/login/login.slice";
import { getConfig } from "config/config.service";
import i18n from "config/config-i18n.service";
import { TranslationCode } from "types/translation-code";
import { getRoutes } from "./routes/routes";
import { IMeta3, JsonType } from "loglines-component";
import { Toast } from "loglines-component";
import axiosInstance from "config/axios-instance.config";
import { jwtDecode } from "jwt-decode";
import { toast } from "context/Toast.context";
import debounce from "lodash.debounce";

export const getBaseUrl = () => {
  const config = getConfig();
  return config.apiUrl;
};

export const fetch = async <D, T>(props: IFetch<T>) => {
  try {
    const response: AxiosResponse<D> = await axiosInstance.get(
      getBaseUrl() + props.endpoint,
      {
        params: props.params,
      },
    );
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      removeSession();
      throw new Error("Unauthorized Access: Please log in");
    } else if (axios.isAxiosError(error) && error?.message) {
      throw new Error(error?.message);
    } else {
      throw new Error("Something error");
    }
  }
};

export const postWithHeader = async <D, T>(
  props: IPost<T>,
  headers: JsonType,
) => {
  const response: AxiosResponse<D> = await axiosInstance.post(
    getBaseUrl() + props.endpoint,
    props?.payload,
    {
      headers: {
        ...headers,
        "Content-Type": props?.isFormData
          ? "multipart/form-data"
          : "application/json",
      },
      params: props?.params,
    },
  );

  if (response.status === 401) {
    removeSession();
  }
  return response.data;
};

export const fetchOptions = async <D>(props: IFetchOptions) => {
  try {
    const response: AxiosResponse<D> = await axiosInstance.get(
      getBaseUrl() + props.endpoint,
    );
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      removeSession();
      throw new Error("Unauthorized Access: Please log in");
    } else if (axios.isAxiosError(error) && error?.message) {
      throw new Error(error?.message);
    } else {
      throw new Error("Something error");
    }
  }
};

export const post = async <D, T>(props: IPost<T>) => {
  let url: string;
  if (props.baseURL) {
    url = props.baseURL = props.baseURL + props.endpoint;
  } else {
    url = getBaseUrl() + props.endpoint;
  }
  const response: AxiosResponse<D> = await axiosInstance.post(
    url!,
    props?.payload,
    {
      headers: {
        ...(props?.headers || {}),
        "Content-Type": props?.isFormData
          ? "multipart/form-data"
          : "application/json",
      },
      params: props?.params,
      withCredentials: props?.withCredentials,
    },
  );

  if (response.status === 401) {
    removeSession();
  }
  return response.data;
};

export const put = async <D, T>(props: IPost<T>) => {
  const response: AxiosResponse<D> = await axiosInstance.put(
    getBaseUrl() + props.endpoint,
    props?.payload,
  );

  if (response.status === 401) {
    removeSession();
  }
  return response.data;
};

export const deleteRequest = async <D, T>(props: IFetch<T>) => {
  const response: AxiosResponse<D> = await axiosInstance.delete(
    getBaseUrl() + props.endpoint,
    { params: props.params },
  );

  if (response.status === 401) {
    removeSession();
  }
  return response.data;
};

export const fecthBlob = async <D, T>(props: IBlob<T>) => {
  try {
    const response: AxiosResponse<D> = await axiosInstance.get(
      getBaseUrl() + props.endpoint,
      {
        params: props?.params,
        responseType: "blob",
      },
    );
    return response;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      removeSession();
      throw new Error("Unauthorized Access: Please log in");
    } else {
      throw new Error("No Data Available");
    }
  }
};

export const formatDateTime = (dateString: string) => {
  // Format based on local time of user's time
  const formattedDate = moment
    .utc(dateString)
    .local()
    .format("D MMM YYYY, HH:mm");
  return formattedDate;
};

export const formatDate = (dateString: string, typeFormat?: string) => {
  // Format based on local time of user's time
  const formattedDate = moment
    .utc(dateString)
    .local()
    .format(typeFormat ? typeFormat : "DD MMM YYYY");
  return formattedDate;
};

export const formatDateMonth = (dateString: string, typeFormat?: string) => {
  const formattedDate = moment(dateString).format(
    typeFormat ? typeFormat : "MMM YYYY",
  );
  return formattedDate;
};

export const formatDateDash = (dateString: string) => {
  const formattedDate = moment(dateString).format("DD-MM-YYYY");
  return formattedDate;
};

export const formatDateDay = (
  dateString: string,
  typeFormat = "ddd, DD/MM/YY",
) => {
  const formattedDate = moment(dateString).format(typeFormat);
  return formattedDate;
};

export const monthYearToISO = (monthYear: string): string | null => {
  try {
    const [month, year] = monthYear.split("/").map(Number);

    if (!month || !year) return null;

    // Construct date in UTC
    const date = new Date(Date.UTC(year, month - 1, 1, 0, 0, 0));

    return date.toISOString(); // e.g. "2025-08-01T00:00:00.000Z"
  } catch {
    return null;
  }
};

export const getModuleParentId = () => {
  let parentIds: string[] = [];

  getRoutes().forEach((dt) => {
    if (!dt.parentId) {
      return;
    }

    parentIds.push(dt.parentId);

    let sub: IRoute[] | undefined = dt.sub;
    if (sub) {
      sub?.forEach((dtSub) => {
        if (!dtSub.parentId) {
          return;
        }
        parentIds.push(dtSub.parentId);
      });
    }
  });

  return parentIds;
};

export const toCamelCase = (str: string) => {
  // Split kata-kata berdasarkan spasi atau underscore
  const words = str.split(/\s|_/);

  // Ubah setiap kata menjadi camelCase
  const camelCaseWords = words.map((word, index) => {
    // Pada kata pertama, gunakan huruf kecil
    if (index === 0) {
      return word.toLowerCase();
    }

    // Pada kata lainnya, gunakan huruf besar di awal
    return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
  });

  // Gabungkan kata-kata menjadi satu string
  return camelCaseWords.join("");
};

export const revertToTitleCase = (str: string) => {
  // Breaks a string into an array of words
  let words = str.match(/[A-Za-z][a-z]*/g) || [];

  // Combine words with spaces and change the first letter of each word to uppercase
  return words
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

export const numberWithCommas = (x: string) => {
  return x?.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};

export const capitalizeFirstLetter = (str: string) => {
  const words = str.split(/\s|_/);

  const CapitalizedFirstLetter = words.map((word) => {
    return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
  });

  return CapitalizedFirstLetter.join(" ");
};

export const removeUnderscores = (text: string) => text.replace(/_/g, " ");

/**
 * Hook that alerts clicks outside of the passed refCombine words with spaces and change the first letter of each word to uppercase
 */
export function useOutsideClickHandling(ref: any, func: () => void) {
  useEffect(() => {
    /**
     * Alert if clicked on outside of element
     */
    function handleClickOutside(event: any) {
      if (ref.current && !ref.current.contains(event.target)) {
        func();
      }
    }
    // Bind the event listener
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      // Unbind the event listener on clean up
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [ref]);
}

// copy text to clipboard
export const copyTextToClipboard = (
  id: string,
  iconClassNames: string = "",
) => {
  // Mengambil elemen berdasarkan ID
  const getContainer = document.getElementById(id);

  // Mengambil nilai teks dari elemen div
  const inputElement: any = getContainer
    ? getContainer.querySelector("input")
    : null;

  const textValue = inputElement
    ? (inputElement as HTMLInputElement).value
    : (getContainer?.textContent as string);

  // Menyalin teks ke clipboard
  navigator.clipboard
    .writeText(textValue)
    .then(() => {
      // Mengubah ikon menjadi tanda centang setelah berhasil disalin ke clipboard
      const iconElement = getContainer?.querySelector(".ri-file-copy-line");
      console.log(iconElement);

      if (iconElement) {
        iconElement.className = `${iconClassNames} ri-check-line`;

        // Setelah 1.5 detik, kembalikan ikon ke ikon semula
        setTimeout(() => {
          iconElement.className = `${iconClassNames} ri-file-copy-line cursor-pointer`;
        }, 1500);
      }
    })
    .catch((err) => {
      console.error("Failed to copy text: ", err);
    });
};
export function changeInputValueToZero(id: string, value: string): void {
  // Mendapatkan referensi ke elemen input berdasarkan ID
  const myInput: HTMLInputElement | null = document.getElementById(
    id,
  ) as HTMLInputElement;

  // Memastikan elemen ditemukan sebelum mengubah nilai
  if (myInput && value === "") {
    // Mengubah nilai elemen input
    myInput.value = "0";
  }
}

export const mapPath = (path: string) => {
  if (typeof path !== "string") return [];
  const pathArray = path.split("/")?.filter((data) => data);
  return pathArray;
};

export const openEmailClient = (emailAddress: string) => {
  var subject = "Subject";
  var body = "--- Body ---";

  var mailtoUrl =
    "mailto:" +
    encodeURIComponent(emailAddress) +
    "?subject=" +
    encodeURIComponent(subject) +
    "&body=" +
    encodeURIComponent(body);

  window.open(mailtoUrl);
};

export const translate = (value: TranslationCode, options?: any) => {
  // @ts-ignore
  return value && i18n.t(value, options);
};

export const errorAxiosToast = (
  error: unknown,
  { header, message }: { header: string; message: string },
) => {
  if (error instanceof Error) {
    Toast({
      header: `${header ? header : "Network Error"}`,
      message: `${message}`,
      type: "error",
    });
  } else {
    Toast({
      header: header,
      message: message,
      type: "error",
    });
  }
  return undefined;
};

export const errorAxiosToast2 = (
  error: unknown,
  { header, message }: { header: string; message: string },
) => {
  if (error instanceof Error) {
    toast.error(`${message}`, `${header ? header : "Network Error"}`);
  } else {
    toast.error(`${message}`, `${header}`);
  }
  return undefined;
};

export const createDataSuccessToast = ({
  moduleName,
  objectName,
}: {
  moduleName: string;
  objectName: string;
}) => {
  Toast({
    header: `Create ${moduleName} Success`,
    message: `A new ${moduleName},  ${objectName} has been successfully created`,
    type: "success",
  });
  return undefined;
};

export const updateDataSuccessToast = ({
  moduleName,
  objectName,
}: {
  moduleName: string;
  objectName: string;
}) => {
  Toast({
    header: `Update ${moduleName} Success`,
    message: `${moduleName} data,  ${objectName.toUpperCase()} has been successfully updated`,
    type: "success",
  });
  return undefined;
};

export const deleteDataSuccessToast = ({
  moduleName,
}: {
  moduleName: string;
}) => {
  Toast({
    header: `Delete ${moduleName} Success`,
    message: `${moduleName} data has been successfully deleted`,
    type: "success",
  });
  return undefined;
};

export const existingCodeErrorToast = ({
  method,
  moduleName,
}: {
  method: string;
  moduleName: string;
}) => {
  Toast({
    header: `${method} ${moduleName} Failed`,
    message: `Failed to ${method.toLowerCase()} data.`,
    type: "error",
  });
  return undefined;
};

export const patching = async <D, T>(props: IPost<T>) => {
  const response: AxiosResponse<D> = await axiosInstance.patch(
    getBaseUrl() + props.endpoint,
    props?.payload,
  );

  if (response.status === 401) {
    removeSession();
  }
  return response.data;
};

export const parseExpTokenToLocaleStringDate = (authToken: string) => {
  const { exp } = jwtDecode(authToken);

  return new Date((exp as number) * 1000).toLocaleString();
};

// convert raw meta from response to meta3
export const convertRawMetaToMeta3 = (rawMeta: IRawMeta): IMeta3 => {
  return {
    page: rawMeta.currentPage,
    size: rawMeta.perPage,
    total_data: rawMeta.totalItems,
    data_count: rawMeta.perPage,
    total_page: rawMeta.totalPages,
    is_first: rawMeta.currentPage === 1,
    is_last: rawMeta.currentPage === rawMeta.totalPages,
    start: rawMeta.indexStart,
    end: rawMeta.indexEnd,
  };
};

export const normalizeMonthRange = (startMonth: string, endMonth: string) => {
  const [sMonth, sYear] = startMonth.split("/");
  const [eMonth, eYear] = endMonth.split("/");

  const start = new Date(Number(sYear), Number(sMonth) - 1, 1);

  const end = new Date(Number(eYear), Number(eMonth) - 1, 1);

  end.setMonth(end.getMonth() + 1);

  return {
    StartDate: start.toISOString(),
    EndDate: end.toISOString(),
  };
};

/**
 * Returns a debounced wrapper around an async function (global fn debounce)
 */
export function createDebouncedLoader<TParams, TResult>(
  asyncFn: AsyncFn<TParams, TResult>,
  wait = 300,
) {
  let debouncedFn: ReturnType<typeof debounce> | null = null;

  // wrapper function that will be returned
  const wrapper = (params: TParams, immediate = false): Promise<TResult> => {
    if (immediate) {
      return asyncFn(params);
    }

    if (!debouncedFn) {
      debouncedFn = debounce(
        (
          p: TParams,
          resolve: (v: TResult) => void,
          reject: (e?: unknown) => void,
        ) => {
          asyncFn(p).then(resolve).catch(reject);
        },
        wait,
      );
    }

    return new Promise((resolve, reject) => {
      debouncedFn!(params, resolve, reject);
    });
  };

  // ✅ attach cancel method from lodash debounce
  wrapper.cancel = () => debouncedFn?.cancel();

  return wrapper;
}
