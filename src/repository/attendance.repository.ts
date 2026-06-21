import { IFetchParams, IResponseData, IResponseRawData } from "common/common.interface";
import {
  fetch,
  errorAxiosToast2,
} from "common/common.service";
import { octEndpoints } from "endpoints/oct.endpoint";
import { IAttendance, IAttendanceResponse } from "./interface/attendance.interface";


export const getAttendance = async (
  params: IFetchParams,
  showErrorToast?: boolean
) => {
  try {
    const endpoint = `${octEndpoints.attendance.attendanceCheck}`;
    const response = await fetch<IAttendanceResponse, IFetchParams>({
      endpoint: endpoint,
      params: {
        MonthFilter: params.startDate ?? undefined,
        CrewIds: params.crewId ?? undefined,
        RankIds: params.ranksId ?? undefined,
        BuddyCrewIds: params.buddyCrewId ?? undefined,
        VesselIds : params.vesselId ?? undefined,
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
