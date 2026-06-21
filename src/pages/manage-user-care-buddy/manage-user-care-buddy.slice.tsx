import { PayloadAction, createSlice } from "@reduxjs/toolkit";
import { RootState } from "store";
import { IFetchParams } from "common/common.interface";
import { IMeta3 } from "loglines-component";
import { IManageUserBuddy, IManageUserBuddyDetail, IManageUserBuddyHeader, IMetaCustom } from "repository/interface/manage-user-care-buddy";

interface IManageUserBuddySlice {
  data: IManageUserBuddy[];
  dataHeader: IManageUserBuddyHeader;
  dataDetail: IManageUserBuddyDetail;
  isLoading: boolean;
  isLoadingDetail: boolean;
  meta: IMeta3;
  fetchParams: IFetchParams;
}
export const initialState: IManageUserBuddySlice = {
  data: [],
  dataHeader: {
    tabStatusData: "",
    adminTotalData: 0,
    regularTotalData: 0,
  },
  dataDetail: {
      userId: "",
      crewId: "",
      crewCode: undefined,
      name: "",
      email: "",
      role: "",
      lastAccess: "",
      isActive: false,
      vesselName: "",
      isCrewActive: false,
      crewName: "",
      crewRank: ""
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
      end: 0
  },
  fetchParams: {
    isAdminTab: undefined,
    search: '',
    pageIndex: 1,
    pageSize: 20,
  },
};

const userBuddySlice = createSlice({
  name: "userBuddy",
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
    setData(state, action: PayloadAction<{data: IManageUserBuddy[], meta: IMetaCustom}>) {
      const data = action.payload;
      const newData = data.data;
      const newMeta = data.meta;
      return {
        ...state,
        data: newData,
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
        } as IMeta3
      };
    },
    setDataDetail(state, action: PayloadAction<IManageUserBuddyDetail>) {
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
  state.userBuddy.isLoading || false;
export const isLoadingDetailSelector = (state: RootState) =>
  state.userBuddy.isLoadingDetail || false;
export const userBuddyParamSelector = (state: RootState) =>
  state.userBuddy.fetchParams || {};
export const userBuddyDataSelector = (state: RootState) => state.userBuddy.data || [];
export const userBuddyDataDetailSelector = (state: RootState) =>
  state.userBuddy.dataDetail || [];
export const userBuddyHeaderDataSelector = (state: RootState) =>
  state.userBuddy.dataHeader || [];
export const userBuddyMetaSelector = (state: RootState) => state.userBuddy.meta || {};

// all actions
export const {
  setData,
  setDataDetail,
  setDataHeader,
  setFetchParam,
  setIsLoading,
  resetFetchParam
} = userBuddySlice.actions;

export default userBuddySlice.reducer;
