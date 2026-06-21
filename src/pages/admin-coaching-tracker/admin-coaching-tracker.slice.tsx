import { PayloadAction, createSlice } from "@reduxjs/toolkit";
import { RootState } from "store";
import { IFetchParams, IResponseData } from "common/common.interface";
import { IDropdownItem, IMeta3 } from "loglines-component";
import {
  IAdminCTDetail,
  IAdminCTSummary,
  IAdminCTSummaryHeader,
  ICoachingHistory,
} from "repository/interface/adminCT.interface";
import { IRCrewNameDropdownAdditionalData } from "repository/interface/dropdown.interface";
import { ICrewNameDropdownAdditionalData } from "common/dropdown/dropdown.interface";

interface IAdminCT {
  data: any;
  dataHeader: IAdminCTSummaryHeader;
  meta: any;
  isLoading: boolean;
  isLoadingDetail: boolean;
  fetchParams: IFetchParams;
  formCreateDropdown: {
    crewNameDropdown: IDropdownItem<ICrewNameDropdownAdditionalData>[];
    crewCodeDropdown: IDropdownItem<ICrewNameDropdownAdditionalData>[];
  };
  filterDropdown: {
    crewDropdown: IDropdownItem<ICrewNameDropdownAdditionalData>[];
  };
  // Details
  detailData: IAdminCTDetail;
  aowData: any[];
  aowDetail: {};
  detailHeaderInfoData: any;
  coachingHistoryDetail: ICoachingHistory[]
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
  formCreateDropdown: {
    crewNameDropdown: [],
    crewCodeDropdown: [],
  },
  filterDropdown: {
    crewDropdown: [],
  },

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
  coachingHistoryDetail: []
};

const adminCTSlice = createSlice({
  name: "adminCT",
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
    setFormCreateCrewNameDropdown(
      state,
      action: PayloadAction<IDropdownItem<ICrewNameDropdownAdditionalData>[]>
    ) {
      state.formCreateDropdown.crewNameDropdown = action.payload;
    },
    setFormCreateCrewCodeDropdown(
      state,
      action: PayloadAction<IDropdownItem<ICrewNameDropdownAdditionalData>[]>
    ) {
      state.formCreateDropdown.crewCodeDropdown = action.payload;
    },
    setFilterCrewDropdown(
      state,
      action: PayloadAction<IDropdownItem<ICrewNameDropdownAdditionalData>[]>
    ) {
      state.filterDropdown.crewDropdown = action.payload;
    },
    setCoachingHistory(
      state,
      action: PayloadAction<ICoachingHistory[]>
    ) {
      state.coachingHistoryDetail = action.payload;
    },
  },
});

// these all the variables used for selector
export const isLoadingDetailSelector = (state: RootState) =>
  state.adminCT.isLoadingDetail || false;
export const adminCTParamSelector = (state: RootState) =>
  state.adminCT.fetchParams || {};
export const adminCTDataSelector = (state: RootState) =>
  state.adminCT.data || [];
export const adminCTDataHeaderSelector = (state: RootState) =>
  state.adminCT.dataHeader || [];
export const adminCTMetaSelector = (state: RootState) =>
  state.adminCT.meta || {};
export const adminCTDetailSelector = (state: RootState) =>
  state.adminCT.detailData || [];
export const aowDetailSelector = (state: RootState) =>
  state.adminCT.aowData || [];
export const aowDetail2Selector = (state: RootState) =>
  state.adminCT.aowDetail || {};
export const coachingHistoryDetailSelector = (state: RootState) =>
  state.adminCT.coachingHistoryDetail || {};
export const assessmentTrackerIsLoading = (state: RootState) =>
  state.adminCT.isLoading;
export const formCreateCrewNameDropdownSelector = (state: RootState) =>
  state.adminCT.formCreateDropdown.crewNameDropdown;
export const formCreateCrewCodeDropdownSelector = (state: RootState) =>
  state.adminCT.formCreateDropdown.crewCodeDropdown;
export const filterCrewDropdownSelector = (state: RootState) =>
  state.adminCT.filterDropdown.crewDropdown;

// all actions
export const {
  setData,
  setDataHeader,
  setFetchParam,
  setDetailData,
  setIsLoading,
  setAowData,
  setAowDetail,
  setFormCreateCrewNameDropdown,
  setFormCreateCrewCodeDropdown,
  setFilterCrewDropdown,
  setCoachingHistory
} = adminCTSlice.actions;

export default adminCTSlice.reducer;
