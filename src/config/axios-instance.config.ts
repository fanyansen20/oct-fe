import axios, { AxiosError, AxiosRequestConfig } from "axios";
import QueryString from "qs";
import { store } from "store";
import { logoutAction, setLoginData } from "pages/login/login.slice";
import { IAuth } from "repository/interface/auth.interface";
import { jwtDecode } from "jwt-decode";
import { differenceInMinutes } from "date-fns";
import { octEndpoints } from "endpoints/oct.endpoint";
import { getBaseUrl } from "common/common.service";

let isRefreshing = false;
let subscribers: ((token: string) => void)[] = [];

const subscribeTokenRefresh = (cb: (token: string) => void) => {
  subscribers.push(cb);
};

const onTokenRefreshed = (newToken: string) => {
  subscribers.forEach((cb) => cb(newToken));
  subscribers = [];
};

const axiosInstance = axios.create({
  paramsSerializer: (params) =>
    QueryString.stringify(params, { arrayFormat: "repeat" }),
});

// Add request interceptor
axiosInstance.interceptors.request.use(async (config) => {
  const currentAccessToken = store.getState().login.data?.accessToken;
  const currentRefreshToken = store.getState().login.data?.refreshToken;
  const decodedJwt = currentAccessToken ? jwtDecode(currentAccessToken) : {};

  const expiredDurationInMinutes =
    decodedJwt?.exp &&
    differenceInMinutes(
      new Date((decodedJwt?.exp as number) * 1000),
      new Date()
    );

  // Skip if no token
  if (!currentAccessToken || !decodedJwt?.exp) return config;

  const isExpired = expiredDurationInMinutes && expiredDurationInMinutes < 2;

  if (!isExpired) {
    config.headers.set("Authorization", `Bearer ${currentAccessToken}`);
    return config;
  }

  return new Promise((resolve) => {
    subscribeTokenRefresh((newToken) => {
      config.headers.set("Authorization", `Bearer ${newToken}`);
      resolve(config);
    });

    if (!isRefreshing) {
      isRefreshing = true;
      // Make a request to your auth server to refresh the token.
      axios
        .post(
          getBaseUrl() + octEndpoints.auth.refreshToken,
          { refreshToken: currentRefreshToken },
          {
            headers: {
              "Content-Type": "application/json",
            },
            withCredentials: true, // keep if your backend uses cookies for auth
          }
        )
        .then((response) => {
          const responseData = response?.data as IAuth;

          store.dispatch(setLoginData(responseData));
          onTokenRefreshed(responseData.data?.accessToken ?? ''); // Retry the original request with the new access token.
        })
        .catch((refreshError) => {
          // Handle refresh token errors by clearing stored tokens and redirecting to the login page.
          console.error("Token refresh failed:", refreshError);
          store.dispatch(logoutAction());
          window.location.href = "/#/login";
          resolve(Promise.reject(refreshError));
        })
        .finally(() => {
          isRefreshing = false;
        });
    }
  });
});

// Add response interceptor for retrying failed requests due to expired tokens
axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const axiosError = error as AxiosError;
    const originalRequest = axiosError.config as AxiosRequestConfig & {
      _retry?: boolean;
    };

    // Skip retry if already tried or not 401
    if (
      axiosError.response?.status !== 401 ||
      originalRequest._retry ||
      originalRequest.url?.includes(octEndpoints.auth.refreshToken)
    ) {
      // const errorFetchResponse = axiosError.response
      //     ?.data as IResponseData<unknown>

      // ToastError(
      //     `${axiosError.response?.status ? `${axiosError.response.status} Error: ${errorFetchResponse?.message}` : errorFetchResponse?.message || axiosError?.message}`,
      // )

      return Promise.reject(axiosError);
    }

    originalRequest._retry = true;

    if (
      axiosError.response?.status === 401 &&
      (originalRequest.url?.includes("login") ||
        originalRequest.url?.includes("setup") ||
        originalRequest.url?.includes("password"))
    ) {
      return Promise.reject(axiosError);
    }

    return new Promise((resolve) => {
      subscribeTokenRefresh((newToken) => {
        if (originalRequest.headers) {
          originalRequest.headers["Authorization"] = `Bearer ${newToken}`;
        }
        resolve(axiosInstance(originalRequest)); // Retry the original request with the new access token.
      });
    });
  }
);

export default axiosInstance;
