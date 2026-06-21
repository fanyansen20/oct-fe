import { IFetchParams, IResponseData } from "common/common.interface";
import {
    fetch,
    errorAxiosToast2,
    post,
    patching,
} from "common/common.service";
import { octEndpoints } from "endpoints/oct.endpoint";
import { IManageUserDetailRes, IManageUserRes } from "./interface/manage-user.interface";
import { IEditAdminForm, IEditAssessorForm, IResetPasswordForm, ISetupAccountAdminForm, ISetupAccountAssessorForm } from "form-validation/user-manager.vallidation";

export const getManageUser = async (
    params: IFetchParams,
    showErrorToast?: boolean
) => {
    try {
        const endpoint = `${octEndpoints.userManagement.user}`;
        const response = await fetch<IManageUserRes, IFetchParams>({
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

export const getManageUserDetail = async (
    params: IFetchParams,
    showErrorToast?: boolean
) => {
    try {
        const endpoint = `${octEndpoints.userManagement.user}/${params.crewId}`;
        const response = await fetch<IManageUserDetailRes, IFetchParams>({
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

export const submitAccountFunc = async (payload: ISetupAccountAdminForm) => {
  try {
    const endpoint = `user/create-admin-user`;
    const response = await post<IResponseData<any>,  ISetupAccountAdminForm>({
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

export const submitAccountAssessorFunc = async (payload: ISetupAccountAssessorForm) => {
  try {
    const endpoint = `user/setup-assessor-account`;
    const response = await post<IResponseData<any>,  ISetupAccountAdminForm>({
      endpoint: endpoint,
      payload,
    });
    return response;
  } catch (error: any) {
    console.error("ERROR", error);
    errorAxiosToast2(error, {
      header: "Failed submit an assessor",
      message: error.response?.data?.title ?? "",
    });
    return undefined;
  }
};

export const submitEditAdminFunc = async (payload: IEditAdminForm, userId: string) => {
  try {
    const endpoint = `user/${userId}/admin-details`;
    const response = await patching<IResponseData<any>,  IEditAdminForm>({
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

export const submitEditAssessorFunc = async (payload: IEditAssessorForm, userId: string) => {
  try {
    const endpoint = `user/${userId}/assessor-details`;
    const response = await patching<IResponseData<any>,  IEditAdminForm>({
      endpoint: endpoint,
      payload: {email: payload.email},
    });
    return response;
  } catch (error: any) {
    console.error("ERROR", error);
    errorAxiosToast2(error, {
      header: "Failed edit an assessor",
      message: error.response?.data?.title ?? "",
    });
    return undefined;
  }
};

export const resetPasswordDFunc = async (payload: IResetPasswordForm, userId: string) => {
  try {
    const endpoint = `user/${userId}/reset-password-by-admin`;
    const response = await post<IResponseData<any>,  IResetPasswordForm>({
      endpoint: endpoint,
      payload,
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

export const suspendUserFunc = async (params: IFetchParams) => {
  try {
    const endpoint = `user/${params.crewId}/suspend-user`;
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

export const unsuspendUserFunc = async (params: IFetchParams) => {
  try {
    const endpoint = `user/${params.crewId}/unsuspend-user`;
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