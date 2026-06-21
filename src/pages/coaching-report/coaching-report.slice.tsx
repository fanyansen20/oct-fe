import { PayloadAction, createSlice } from "@reduxjs/toolkit";
import { RootState } from "store";
import { IFetchParams, IResponseData } from "common/common.interface";
import { IMeta3 } from "loglines-component";
import {
  IAdminCTSummary,
  IAdminCTSummaryHeader,
  IExportHeader,
} from "repository/interface/adminCT.interface";

interface IAdminCT {
  data: any;
  dataHeader: IExportHeader;
  meta: any;
  isLoading: boolean;
  isLoadingDetail: boolean;
  fetchParams: IFetchParams;
  detailHeaderInfoData: IExportHeader
  
}
export const initialState: IAdminCT = {
  data: [],
  dataHeader: {},
  meta: {
    page: 0,
    size: 0,
    total_data: 0,
    data_count: 0,
    total_page: 0,
    is_first: true,
    is_last: true,
    start: 0,
    end: 0,
  },
  isLoading: false,
  isLoadingDetail: false,

  // Details
  fetchParams: {
    recountingData: true,
  },
  detailHeaderInfoData: {},
};

const coachingReportSlice = createSlice({
  name: "coachingReport",
  initialState,
  reducers: {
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

    setData(state, action: PayloadAction<IResponseData<any>>) {
      const data = action.payload;
      const newMeta = data.meta as any;
      return {
        ...state,
        data: data.data as IAdminCTSummary,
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
export const isLoadingDetailSelector = (state: RootState) =>
  state.coachingReport.isLoadingDetail || false;
export const reportParamSelector = (state: RootState) =>
  state.coachingReport.fetchParams || {};
export const reportDataSelector = (state: RootState) =>
  state.coachingReport.data || [];
export const reportDataHeaderSelector = (state: RootState) =>
  state.coachingReport.dataHeader || [];
export const reportMetaSelector = (state: RootState) =>
  state.coachingReport.meta || {};

// all actions
export const {
  setData,
  setDataHeader,
  setFetchParam,
  setIsLoading,
} = coachingReportSlice.actions;

export default coachingReportSlice.reducer;
