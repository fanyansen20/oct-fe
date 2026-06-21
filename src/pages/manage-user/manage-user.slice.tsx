import { PayloadAction, createSlice } from "@reduxjs/toolkit";
import { RootState } from "store";
import { IFetchParams } from "common/common.interface";
import {
  IManageUser,
  IManageUserDetail,
  IManageUserHeader,
} from "repository/interface/manage-user.interface";
import { IMeta3 } from "loglines-component";

interface IManageUserSlice {
  data: IManageUser[];
  dataHeader: IManageUserHeader;
  dataDetail: IManageUserDetail;
  isLoading: boolean;
  isLoadingDetail: boolean;
  meta: IMeta3;
  fetchParams: IFetchParams;
}
export const initialState: IManageUserSlice = {
  data: [],
  dataHeader: {
    tabStatusData: "",
    adminTotalData: 0,
    assessorTotalData: 0,
  },
  dataDetail: {
    userId: "",
    crewId: "",
    crewCode: 0,
    name: "",
    email: "",
    vesselName: "",
    role: "",
    lastAccess: "",
    isActive: false,
  },
  isLoading: false,
  isLoadingDetail: false,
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
  fetchParams: {
    isAdminTab: undefined,
    search: '',
    pageIndex: 1,
    pageSize: 20,
  },
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    resetFetchParam: () => initialState,
    setIsLoading(state, action: PayloadAction<boolean>) {
      const data = action.payload;
      return { ...state, isLoading: data };
    },
    setIsLoadingDetail(state, action: PayloadAction<boolean>) {
      const data = action.payload;
      return { ...state, isLoadingDetail: data };
    },
    setFetchParam(state, action: PayloadAction<IFetchParams>) {
      const data = action.payload;
      return { ...state, fetchParams: data };
    },
    setData(state, action: PayloadAction<any>) {
      const data = action.payload;
      const newMeta = data.meta;
      return {
        ...state,
        data: data.data,
        meta: {
          page: newMeta.currentPage,
          size: newMeta.perPage,
          total_data: newMeta.totalItems,
          data_count: newMeta.perPage,
          total_page: newMeta.totalPages,
          is_first: newMeta.currentPage === 1,
          is_last: newMeta.currentPage === newMeta.totalPages,
          start: newMeta.indexStart,
          end: newMeta.indexEnd,
        } as IMeta3,
      };
    },
    setDataDetail(state, action: PayloadAction<any>) {
      const data = action.payload;
      return {
        ...state,
        dataDetail: data,
      };
    },
    setDataHeader(state, action: PayloadAction<any>) {
      const data = action.payload;
      return {
        ...state,
        dataHeader: data,
      };
    },
  },
});

// these all the variables used for selector
export const isLoadingSelector = (state: RootState) =>
  state.user.isLoading || false;
export const isLoadingDetailSelector = (state: RootState) =>
  state.user.isLoadingDetail || false;
export const userParamSelector = (state: RootState) =>
  state.user.fetchParams || {};
export const userDataSelector = (state: RootState) => state.user.data || [];
export const userDataDetailSelector = (state: RootState) =>
  state.user.dataDetail || [];
export const userHeaderDataSelector = (state: RootState) =>
  state.user.dataHeader || [];
export const userMetaSelector = (state: RootState) => state.user.meta || {};

// all actions
export const {
  setData,
  setDataDetail,
  setDataHeader,
  setFetchParam,
  setIsLoading,
  resetFetchParam
} = userSlice.actions;

export default userSlice.reducer;
