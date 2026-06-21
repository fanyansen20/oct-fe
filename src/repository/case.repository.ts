import { IResponseData, IResponseRawData } from "common/common.interface";
import {
  fetch,
  errorAxiosToast2,
  normalizeMonthRange,
  post,
  patching,
  deleteRequest,
  put,
  fecthBlob,
} from "common/common.service";
import { octEndpoints } from "endpoints/oct.endpoint";
import {
  ICaseList,
  ICaseDetails,
  IFetchParamCase,
  ICreateCasePayload,
  ICreateCaseResponse,
  IUpdateCaseDetailsPayload,
  ICaseConcern,
  IExportCaseParams,
} from "./interface/case.interface";

export const getCase = async (params: IFetchParamCase) => {
  try {
    const endpoint = `${octEndpoints.case.case}`;
    const response = await fetch<IResponseRawData<ICaseList>, IFetchParamCase>({
      endpoint: endpoint,
      params: params,
    });
    return response;
  } catch (error: any) {
    console.error(error);
    errorAxiosToast2(error, {
      header: "Failed",
      message: error.response?.data.message ?? "",
    });
    return undefined;
  }
};

export const getCaseDetails = async (id: string) => {
  try {
    const endpoint = `${octEndpoints.case.case}/${id}`;
    const response = await fetch<IResponseData<ICaseDetails>, string>({
      endpoint: endpoint,
      params: id,
    });
    return response;
  } catch (error: any) {
    errorAxiosToast2(error, {
      header: "Failed",
      message: error.response?.data.message ?? "",
    });
    return undefined;
  }
};

export const createCase = async (payload: ICreateCasePayload) => {
  try {
    const endpoint = `${octEndpoints.case.case}`;
    const response = await post<
      IResponseData<ICreateCaseResponse>,
      ICreateCasePayload
    >({
      endpoint: endpoint,
      payload,
    });
    return response;
  } catch (error: any) {
    errorAxiosToast2(error, {
      header: "Failed",
      message: error.response?.data.message ?? "",
    });
    return undefined;
  }
};

export const editCaseCrewDetails = async (caseId: string, crewId: string) => {
  try {
    const endpoint = `${octEndpoints.case.case}/${caseId}/crew-details`;

    const response = await patching<IResponseData<any>, { crewId: string }>({
      endpoint: endpoint,
      payload: {
        crewId,
      },
    });
    return response;
  } catch (error: any) {
    console.error(error);
    errorAxiosToast2(error, {
      header: "Failed",
      message: error.response?.data.message ?? "",
    });
    return undefined;
  }
};

export const updateCaseDetails = async (
  caseId: string,
  payload: IUpdateCaseDetailsPayload,
) => {
  try {
    const endpoint = `${octEndpoints.case.case}/${caseId}`;
    const response = await patching<
      IResponseData<any>,
      IUpdateCaseDetailsPayload
    >({
      endpoint: endpoint,
      payload,
    });
    return response;
  } catch (error: any) {
    console.error(error);
    errorAxiosToast2(error, {
      header: "Failed",
      message: error.response?.data.message ?? "",
    });
    return undefined;
  }
};

export const deleteCase = async (caseId: string) => {
  try {
    const endpoint = `${octEndpoints.case.case}/${caseId}`;
    const response = await deleteRequest<IResponseData<any>, any>({
      endpoint: endpoint,
    });
    return response;
  } catch (error: any) {
    console.error(error);
    errorAxiosToast2(error, {
      header: "Failed",
      message: error.response?.data.message ?? "",
    });
    return undefined;
  }
};

export const submitCaseRemarks = async (caseId: string, remarks: string) => {
  try {
    const endpoint = `${octEndpoints.case.case}/${caseId}/submit-case`;
    const response = await patching<IResponseData<any>, any>({
      endpoint: endpoint,
      payload: {
        remarks: remarks,
      },
    });
    return response;
  } catch (error: any) {
    console.error(error);
    errorAxiosToast2(error, {
      header: "Failed",
      message: error.response?.data.message ?? "",
    });
    return undefined;
  }
};

export const saveAsDraftCase = async (caseId: string, remarks: string) => {
  try {
    const endpoint = `${octEndpoints.case.case}/${caseId}/details-of-concern`;
    const response = await put<IResponseData<any>, any>({
      endpoint: endpoint,
      payload: {
        remarks: remarks,
      },
    });
    return response;
  } catch (error: any) {
    console.error(error);
    errorAxiosToast2(error, {
      header: "Failed",
      message: error.response?.data.message ?? "",
    });
    return undefined;
  }
};

export const addRemarks = async (caseId: string, remarks: string) => {
  try {
    const endpoint = `${octEndpoints.case.case}/${caseId}/remarks`;
    const response = await post<IResponseData<ICaseConcern>, any>({
      endpoint: endpoint,
      payload: {
        remarks: remarks,
      },
    });
    return response;
  } catch (error: any) {
    console.error(error);
    return undefined;
  }
};

export const updateRemarks = async (
  caseId: string,
  remarks: string,
  remarksId: string,
) => {
  try {
    const endpoint = `${octEndpoints.case.case}/${caseId}/remarks/${remarksId}`;
    const response = await patching<IResponseData<ICaseConcern>, any>({
      endpoint: endpoint,
      payload: {
        remarks: remarks,
      },
    });
    return response;
  } catch (error: any) {
    console.error(error);
    return undefined;
  }
};

export const deleteRemarks = async (caseId: string, remarksId: string) => {
  try {
    const endpoint = `${octEndpoints.case.case}/${caseId}/remarks/${remarksId}`;
    const response = await deleteRequest<IResponseData<any>, any>({
      endpoint: endpoint,
    });
    return response;
  } catch (error: any) {
    console.error(error);
    errorAxiosToast2(error, {
      header: "Failed",
      message: error.response?.data.message ?? "",
    });
    return undefined;
  }
};

export const resolveCase = async (caseId: string) => {
  try {
    const endpoint = `${octEndpoints.case.case}/${caseId}/resolve-case`;
    const response = await patching<IResponseData<any>, any>({
      endpoint: endpoint,
    });
    return response;
  } catch (error: any) {
    console.error(error);
    errorAxiosToast2(error, {
      header: "Failed",
      message: error.response?.data.message ?? "",
    });
    return undefined;
  }
};

export const exportCaseToExcel = async (params: IExportCaseParams) => {
  try {
    // convert range month to string date time

    const endpoint = `${octEndpoints.case.export_case_to_excel}`;
    const response = await fecthBlob<any, IExportCaseParams>({
      endpoint: endpoint,
      params,
    });
    // Rename file di FE (misalnya berdasarkan tanggal download)
    const filename = `CrewCareReport_${new Date().toISOString().slice(0, 10)}.xlsx`;

    const blob = new Blob([response.data], {
      type: response.headers["content-type"],
    });

    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename; // 👈 rename manual di sini
    document.body.appendChild(link);
    link.click();

    window.URL.revokeObjectURL(url);
    document.body.removeChild(link);

    return response;
  } catch (error: any) {
    console.error(error);
    errorAxiosToast2(error, {
      header: "Failed",
      message: error.response?.data.message ?? "",
    });
    return undefined;
  }
};
