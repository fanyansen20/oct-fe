import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { IFetchParams, IResponseRawData } from "common/common.interface";
import { convertRawMetaToMeta3 } from "common/common.service";
import { IMeta3 } from "loglines-component";
import { IAttendanceMeta } from "repository/interface/attendance.interface";
import { RootState } from "store";
interface IAttendance {
  message: string;
  isSuccess: true;
  data: IAttendance[];
  header: {
    totalCount: number;
    vesselName: string;
  }
  meta: IMeta3;
  fetchParams: IFetchParams;
}

export const initialState: IAttendance = {
  message: "",
  isSuccess: true,
  data: [],
  meta: {
    page: 0,
    size: 0,
    total_data: 0,
    data_count: 0,
    total_page: 0,
    is_first: false,
    is_last: false,
    start: 0,
    end: 0,
  },
  header: {
    totalCount: 0,
    vesselName: "",
  },
  fetchParams: {
    recountingData: true,
  },
};

const attendanceSlice = createSlice({
  name: "attendance",
  initialState,
  reducers: {
    setAttendanceList(state, action) {
      const { data, meta, header } = action.payload;

      // convert meta to IMeta3
      const normalizedMeta = convertRawMetaToMeta3(meta);

      state.data = data;
      state.meta = normalizedMeta;
      state.header = header;
    },
    setFetchParam(state, action: PayloadAction<IFetchParams>) {
      const data = action.payload;
      return { ...state, fetchParams: data };
    },
  },
});

export const attendanceParamSelector = (state: RootState) =>
  state.attendance.fetchParams || {};
export const attendanceDataSelector = (state: RootState) =>
  state.attendance.data || [];
export const attendanceMetaSelector = (state: RootState) =>
  state.attendance.meta || {};
export const attendanceHeaderSelector = (state: RootState) =>
  state.attendance.header || {};

export const { setAttendanceList } = attendanceSlice.actions;


export default attendanceSlice.reducer;
