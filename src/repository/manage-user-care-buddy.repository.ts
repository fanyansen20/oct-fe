import { IFetchParams, IResponseData } from "common/common.interface";
import { octEndpoints } from "endpoints/oct.endpoint";
import { errorAxiosToast2, fetch, patching, post } from "common/common.service";
import { IManageUserBuddyDetailRes, IManageUserBuddyRes } from "./interface/manage-user-care-buddy";
import { IFormUserCrewBuddy } from "form-validation/user-manager-buddy.validation";
import { IResetPasswordForm } from "form-validation/user-manager.vallidation";

export const getManageUserBuddy = async (
    params: IFetchParams,
    showErrorToast?: boolean
) => {
    try {
        const endpoint = `${octEndpoints.userBuddy.user}`;
        const response = await fetch<IManageUserBuddyRes, IFetchParams>({
            endpoint: endpoint,
            params: {
                Name: params.search ?? undefined,
                IsAdminTab: params.isAdminTab ?? undefined,
                PageNumber: params.pageIndex ?? 1,
                PageSize: params.pageSize ?? 20,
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

export const getManageUserBuddyDetail = async (
    params: IFetchParams,
    showErrorToast?: boolean
) => {
    try {
        const endpoint = `${octEndpoints.userBuddy.user}/${params.crewId}`;
        const response = await fetch<IManageUserBuddyDetailRes, IFetchParams>({
            endpoint: endpoint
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

export const submitAdminBuddyFunc = async (payload: IFormUserCrewBuddy) => {
  try {
    const endpoint = `user-buddy/create-admin-user`;
    const response = await post<IResponseData<any>,  IFormUserCrewBuddy>({
      endpoint: endpoint,
      payload,
    });
    return response;
  } catch (error: any) {
    console.error("ERROR", error);
    errorAxiosToast2(error, {
      header: "Failed submit an admin",
      message: error.response?.data?.title ?? "",
    });
    return undefined;
  }
};

export const submitCrewBuddyFunc = async (payload: IFormUserCrewBuddy) => {
  try {
    const endpoint = `user-buddy/create-regular-user`;
    const response = await post<IResponseData<any>,  IFormUserCrewBuddy>({
      endpoint: endpoint,
      payload,
    });
    return response;
  } catch (error: any) {
    console.error("ERROR", error);
    errorAxiosToast2(error, {
      header: "Failed submit an admin",
      message: error.response?.data?.title ?? "",
    });
    return undefined;
  }
};

export const submitEditAdminBuddyFunc = async (payload: IFormUserCrewBuddy, userId: string) => {
  try {
    const endpoint = `user-buddy/${userId}/admin-details`;
    const response = await patching<IResponseData<{}>,  IFormUserCrewBuddy>({
      endpoint: endpoint,
      payload,
    });
    return response;
  } catch (error: any) {
    console.error("ERROR", error);
    errorAxiosToast2(error, {
      header: "Failed",
      message: error.response?.data.message ?? "",
    });
    return undefined;
  }
};

export const submitEditCrewBuddyFunc = async (payload: IFormUserCrewBuddy, userId: string) => {
  try {
    const endpoint = `user-buddy/${userId}/regular-details`;
    const response = await patching<IResponseData<{}>,  IFormUserCrewBuddy>({
      endpoint: endpoint,
      payload,
    });
    return response;
  } catch (error: any) {
    console.error("ERROR", error);
    errorAxiosToast2(error, {
      header: "Failed",
      message: error.response?.data.message ?? "",
    });
    return undefined;
  }
};

export const resetPasswordBuddyFunc = async (userId: string) => {
  try {
    const endpoint = `user-buddy/${userId}/reset-password-by-admin`;
    const response = await post<IResponseData<any>,  IResetPasswordForm>({
      endpoint: endpoint,
    }) as IResponseData<any>;
    return response;
  } catch (error: any) {
    console.error("ERROR", error);
    errorAxiosToast2(error, {
      header: "Failed reset password",
      message: error.response?.data?.title ?? "",
    });
    return undefined;
  }
};

export const suspendUserBuddyFunc = async (params: IFetchParams) => {
  try {
    const endpoint = `user-buddy/${params.crewId}/suspend-user`;
    const response = await patching<IResponseData<any>,  IResetPasswordForm>({
      endpoint: endpoint
    }) as IResponseData<any>;
    return response;
  } catch (error: any) {
    console.error("ERROR", error);
    errorAxiosToast2(error, {
      header: "Failed suspend a user",
      message: error.response?.data?.title ?? "",
    });
    return undefined;
  }
};

export const unsuspendUserBuddyFunc = async (params: IFetchParams) => {
  try {
    const endpoint = `user-buddy/${params.crewId}/unsuspend-user`;
    const response = await patching<IResponseData<any>,  IResetPasswordForm>({
      endpoint: endpoint
    }) as IResponseData<any>;
    return response;
  } catch (error: any) {
    console.error("ERROR", error);
    errorAxiosToast2(error, {
      header: "Failed unsuspend a user",
      message: error.response?.data?.title ?? "",
    });
    return undefined;
  }
};