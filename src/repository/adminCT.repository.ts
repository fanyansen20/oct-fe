import { IFetchParams, IResponseData } from "common/common.interface";
import {
  fetch,
  post,
  patching,
  errorAxiosToast,
  deleteRequest,
  errorAxiosToast2,
  monthYearToISO,
} from "common/common.service";
import { octEndpoints } from "endpoints/oct.endpoint";
import { IFormAOW } from "form-validation/area-of-weakness.validation";
import { IFormNewRecord } from "form-validation/new-record.validation";
import { IAdminCTDetail } from "./interface/adminCT.interface";
import { Toast } from "loglines-component";
import { useToast } from "context/Toast.context";

export const getAdminCT = async (
  params: IFetchParams,
  showErrorToast?: boolean
) => {
  try {
    const endpoint = `${octEndpoints.coaching.detail}/summary`;
    const response = await fetch<IResponseData<any>, IFetchParams>({
      endpoint: endpoint,
      params: {
        StartDate: params.startDate ?? undefined,
        EndDate: params.endDate ?? undefined,
        UserRole: params.userRole ?? "admin",
        CrewIds: params.crewId ?? undefined,
        RankIds: params.ranksId ?? undefined,
        CourseIds: params.courseId ?? undefined,
        TrainingCenterIds: params.trainingCenterId ?? undefined,
        VesselIds: params.vesselId ?? undefined,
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

export const getAdminCTDetail = async (
  params: IFetchParams,
  showErrorToast?: boolean
) => {
  try {
    const endpoint = `${octEndpoints.coaching.detail}/${params.uuid}`;
    const response = await fetch<IResponseData<any>, IFetchParams>({
      endpoint: endpoint,
      params: params,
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

export const getCoachingHistoryDetail = async (
  params: IFetchParams,
  showErrorToast?: boolean
) => {
  try {
    const endpoint = `coaching-weakness/${params.coachingId}/weakness/${params.weaknessId}/history`;
    const response = await fetch<IResponseData<any>, IFetchParams>({
      endpoint: endpoint,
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

export const getPreviewReport = async (
    params: IFetchParams,
    showErrorToast?: boolean,
) => {
    try {
        const endpoint = `${octEndpoints.coaching.detail}/preview-report`
        const response = await fetch<IResponseData<any>, IFetchParams>({
            endpoint: endpoint,
            params: {
                TrainingStartDate: params.startDate ? monthYearToISO(params.startDate) : undefined,
                TrainingEndDate: params.endDate ? monthYearToISO(params.endDate) : undefined,
                PageNumber: params.pageIndex ?? undefined,
                PageSize: params.pageSize ?? undefined
            },
            responseType: "blob",
        })
        return response
    } catch (error: any) {
        console.error(error)
        if (showErrorToast) {
            Toast({
                header: 'Failed Fetch Summary Data',
                message: error.message,
                type: 'error'
            })
        }
        return undefined
    }
}

export const getExcel = async (
    params: IFetchParams,
    showErrorToast?: boolean,
) => {
    try {
        const endpoint = `${octEndpoints.coaching.detail}/export-to-excel`
        const response = await fetch<IResponseData<any>, IFetchParams>({
            endpoint: endpoint,
            params: {
                TrainingStartDate: params.startDate ? monthYearToISO(params.startDate) : undefined,
                TrainingEndDate: params.endDate ? monthYearToISO(params.endDate) : undefined,
            }
        })
        return response
    } catch (error: any) {
        console.error(error)
        if (showErrorToast) {
            Toast({
                header: 'Failed Fetch Excel Report',
                message: error.message,
                type: 'error'
            })
        }
        return undefined
    }
}


export const submitAowDetail = async (
  payload: IFormAOW,
  params: IFetchParams,
  showErrorToast?: boolean
) => {
  try {
    const endpoint = `coaching-weakness/${params.coachingId}/weakness/${params.weaknessId}`;
    const response = await patching<IResponseData<any>, IFetchParams>({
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

export const submitGapAddressed = async (
  payload: IFormAOW,
  params: IFetchParams,
  showErrorToast?: boolean
) => {
  try {
    const endpoint = `coaching-weakness/${params.coachingId}/weakness/${params.weaknessId}/remarks`;
    const response = await post<IResponseData<any>, IFetchParams>({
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

export const deleteAowDetail = async (
  params: IFetchParams,
  showErrorToast?: boolean
) => {
  try {
    const endpoint = `coaching-weakness/${params.uuid}/weakness/${params.weaknessId}`;
    const response = await deleteRequest<IResponseData<any>, IFetchParams>({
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

export const deleteRecord = async (
  params: IFetchParams,
  showErrorToast?: boolean
) => {
  try {
    const endpoint = `coaching/${params.uuid}`;
    const response = await deleteRequest<IResponseData<any>, IFetchParams>({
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

export const submitNewRecord = async (payload: IFormNewRecord) => {
  try {
    const endpoint = `coaching`;
    const response = await post<IResponseData<any>, IFormNewRecord>({
      endpoint: endpoint,
      payload,
    });
    Toast({
      header: "Success!",
      message: `${response.message}`,
      type: "success",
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

export const submitAow = async (payload: IFormAOW, uuid: string) => {
  try {
    const endpoint = `coaching-weakness/${uuid}/weakness`;
    const response = await post<IResponseData<any>, IFormNewRecord>({
      endpoint: endpoint,
      payload,
    });
    return true;
  } catch (error: any) {
    console.error("ERROR", error);
    errorAxiosToast2(error, {
      header: "Failed",
      message: error.response?.data.message ?? "",
    });
    return undefined;
  }
};

export const submitCoaching = async (fetchParams: IFetchParams) => {
  try {
    const endpoint = `coaching/${fetchParams.uuid}/submit`;
    const response = await post<IResponseData<any>, IFormNewRecord>({
      endpoint: endpoint,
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

export const submitFinaliseCoaching = async (
  fetchParams: IFetchParams,
  coachingSummary: string
) => {
  try {
    const endpoint = `coaching/${fetchParams.uuid}/finalise`;
    const response = await post<IResponseData<any>, IFormNewRecord>({
      endpoint: endpoint,
      payload: { coachingSummary: coachingSummary },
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

export const submitTrainingDetail = async (
  payload: IAdminCTDetail,
  uuid: string
) => {
  try {
    const endpoint = `coaching/${uuid}/training-details`;
    const response = await patching<IResponseData<any>, string>({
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

export const submitCrewDetail = async (
  payload: IAdminCTDetail,
  uuid: string
) => {
  try {
    const endpoint = `coaching/${uuid}/crew`;
    const response = await patching<IResponseData<any>, IFormNewRecord>({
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

export const searchCrewCode = async (crewId: number) => {
  try {
    const endpoint = `crew/${crewId}`;
    const response = await fetch<IResponseData<any>, IAdminCTDetail>({
      endpoint: endpoint,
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
