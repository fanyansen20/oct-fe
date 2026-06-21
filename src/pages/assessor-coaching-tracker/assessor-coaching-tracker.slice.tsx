import { PayloadAction, createSlice } from "@reduxjs/toolkit";
import { RootState } from "store";
import { IFetchParams, IResponseData } from "common/common.interface";
import { IDropdownItem, IMeta3 } from "loglines-component";
import {
  IAdminCTDetail,
  IAdminCTSummary,
  IAdminCTSummaryHeader,
} from "repository/interface/adminCT.interface";
import { ICrewNameDropdownAdditionalData } from "common/dropdown/dropdown.interface";

interface IAdminCT {
  data: any;
  dataHeader: IAdminCTSummaryHeader;
  meta: any;
  isLoading: boolean;
  isLoadingDetail: boolean;
  fetchParams: IFetchParams;

  // Details
  detailData: IAdminCTDetail;
  aowData: any[];
  aowDetail: {};
  detailHeaderInfoData: any;
  filterCrewDropdown: IDropdownItem<ICrewNameDropdownAdditionalData>[];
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
  filterCrewDropdown: [],

  // Details

  detailData: {
    coachingId: "-",
    coachingCode: "-",
    coachingStatus: "-",
    coachingPeriod: {
      startDate: null,
      endDate: null,
    },
    coachingCreatedDate: "-",
    coachingSummary: "-",
    courseId: "-",
    courseCode: "-",
    trainingCenterId: "-",
    trainingCenterCode: "-",
    trainingDate: "-",
    crewId: "-",
    crewCode: 0,
    crewName: "-",
    crewRank: "-",
    onBoardDate: "-",
    offBoardDate: "-",
    crewStatus: null,
    totalWeakness: 0.0,
    listAreaOfWeaknessData: [],
  },
  aowData: [],
  aowDetail: {
    area_of_weakness: "-",
    area: "-",
    gap_addressed: "-",
    remarks: "-",
    no: 1,
    latest_assessor: "-",
    latest_vessel: "-",
    last_update: "-",
  },
  fetchParams: {
    recountingData: true,
  },
  detailHeaderInfoData: {},
};

const assessorCTSlice = createSlice({
  name: "assessorCT",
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
    setDataHeader(state, action: PayloadAction<IAdminCTSummaryHeader>) {
      const data = action.payload;
      return {
        ...state,
        dataHeader: data,
      };
    },
    // Details
    setDetailData(state, action: PayloadAction<any>) {
      const data = action.payload;
      return { ...state, detailData: data };
    },
    setAowData(state, action: PayloadAction<any>) {
      const data = action.payload;
      return { ...state, aowData: data };
    },
    setAowDetail(state, action: PayloadAction<any>) {
      const data = action.payload;
      return { ...state, aowDetail: data.aowDetail };
    },
    setFilterCrewDropdown(
      state,
      action: PayloadAction<IDropdownItem<ICrewNameDropdownAdditionalData>[]>
    ) {
      state.filterCrewDropdown = action.payload;
    },
  },
});

// these all the variables used for selector
export const isLoadingDetailSelector = (state: RootState) =>
  state.assessorCT.isLoadingDetail || false;
export const assessorCTParamSelector = (state: RootState) =>
  state.assessorCT.fetchParams || {};
export const assessorCTDataSelector = (state: RootState) =>
  state.assessorCT.data || [];
export const assessorCTDataHeaderSelector = (state: RootState) =>
  state.assessorCT.dataHeader || [];
export const assessorCTMetaSelector = (state: RootState) =>
  state.assessorCT.meta || {};
export const assessorCTDetailSelector = (state: RootState) =>
  state.assessorCT.detailData || [];
export const aowDetailSelector = (state: RootState) =>
  state.assessorCT.aowData || [];
export const aowDetail2Selector = (state: RootState) =>
  state.assessorCT.aowDetail || {};
export const assessmentTrackerIsLoading = (state: RootState) =>
  state.assessorCT.isLoading;
export const filterCrewDropdownSelector = (state: RootState) =>
  state.assessorCT.filterCrewDropdown;

// all actions
export const {
  setData,
  setDataHeader,
  setFetchParam,
  setDetailData,
  setIsLoading,
  setAowData,
  setAowDetail,
  setFilterCrewDropdown,
} = assessorCTSlice.actions;

export default assessorCTSlice.reducer;
