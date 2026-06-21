import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { IDropdownItem } from "loglines-component";
import { RootState } from "store";
import { ICrewNameDropdownAdditionalData } from "./dropdown.interface";
import {
  IAdditionalCaseCrewDropdown,
  IAdditionalDropdownCategory,
} from "repository/interface/case-dropdown.interface";

interface IDropdownInitial {
  trainingCenter: IDropdownItem<ICrewNameDropdownAdditionalData>[];
  courses: IDropdownItem<ICrewNameDropdownAdditionalData>[];
  crewsName: IDropdownItem<ICrewNameDropdownAdditionalData>[];
  crewsCode: IDropdownItem<ICrewNameDropdownAdditionalData>[];
  vesselCode: IDropdownItem<ICrewNameDropdownAdditionalData>[];
  rankCode: IDropdownItem<ICrewNameDropdownAdditionalData>[];
  caseDropdown: {
    crewNameDropdown: IDropdownItem<IAdditionalCaseCrewDropdown>[];
    crewCodeDropdown: IDropdownItem<ICrewNameDropdownAdditionalData>[];
    crewRankDropdown: IDropdownItem[];
    categoryDropdown: IDropdownItem<IAdditionalDropdownCategory>[];
    subCategoryDropdown: IDropdownItem[];
    buddyNameDropdown: IDropdownItem<IAdditionalCaseCrewDropdown>[];
  };
}

const initialState: IDropdownInitial = {
  trainingCenter: [],
  courses: [],
  crewsName: [],
  crewsCode: [],
  vesselCode: [],
  rankCode: [],
  caseDropdown: {
    crewNameDropdown: [],
    crewRankDropdown: [],
    categoryDropdown: [],
    crewCodeDropdown: [],
    buddyNameDropdown: [],
    subCategoryDropdown: [],
  },
};

const dropdownSlice = createSlice({
  name: "common",
  initialState,
  reducers: {
    setTrainingCenter: (state, action: PayloadAction<IDropdownItem<any>[]>) => {
      state.trainingCenter = action.payload;
    },
    setCourses: (state, action: PayloadAction<IDropdownItem<any>[]>) => {
      state.courses = action.payload;
    },
    setCrewsName: (state, action: PayloadAction<IDropdownItem<any>[]>) => {
      state.crewsName = action.payload;
    },
    setCrewsCode: (state, action: PayloadAction<IDropdownItem<any>[]>) => {
      state.crewsCode = action.payload;
    },
    setVesselCode: (state, action: PayloadAction<IDropdownItem<any>[]>) => {
      state.vesselCode = action.payload;
    },
    setRankCode: (state, action: PayloadAction<IDropdownItem<any>[]>) => {
      state.rankCode = action.payload;
    },

    setCaseCrewName: (
      state,
      action: PayloadAction<IDropdownItem<IAdditionalCaseCrewDropdown>[]>,
    ) => {
      state.caseDropdown.crewNameDropdown = action.payload;
    },
    setCaseCrewRank: (state, action: PayloadAction<IDropdownItem[]>) => {
      state.caseDropdown.crewRankDropdown = action.payload;
    },
    setCaseCategory: (
      state,
      action: PayloadAction<IDropdownItem<IAdditionalDropdownCategory>[]>,
    ) => {
      state.caseDropdown.categoryDropdown = action.payload;
    },
    setCaseSubCategory: (state, action: PayloadAction<IDropdownItem[]>) => {
      state.caseDropdown.subCategoryDropdown = action.payload;
    },
    setCrewCode: (
      state,
      action: PayloadAction<IDropdownItem<IAdditionalCaseCrewDropdown>[]>,
    ) => {
      // mapping result data
      const mappingData: IDropdownItem<ICrewNameDropdownAdditionalData>[] =
        action.payload.map((item) => ({
          label: item.additionalData?.crewCode ?? "",
          value: item.value,
          additionalData: {
            crewName: item.label?.toString() ?? "",
            crewCode: item.additionalData?.crewCode ?? 0,
            rankName: item.additionalData?.rankName ?? "",
          },
        }));

      state.caseDropdown.crewCodeDropdown = mappingData;
    },
    setCaseBuddyName: (
      state,
      action: PayloadAction<IDropdownItem<IAdditionalCaseCrewDropdown>[]>,
    ) => {
      state.caseDropdown.buddyNameDropdown = action.payload;
    },
  },
});

export const {
  setTrainingCenter,
  setCourses,
  setCrewsName,
  setCrewsCode,
  setVesselCode,
  setRankCode,
  setCaseCrewName,
  setCaseCrewRank,
  setCaseCategory,
  setCrewCode,
  setCaseBuddyName,
  setCaseSubCategory,
} = dropdownSlice.actions;

export const dropdownSelector = (state: RootState) => state.dropdown;

export const dropdownTrainingCenterSelector = (state: RootState) =>
  state.dropdown.trainingCenter;
export const dropdownCoursesSelector = (state: RootState) =>
  state.dropdown.courses;
export const dropdownCrewsNameSelector = (state: RootState) =>
  state.dropdown.crewsName;
export const dropdownCrewsCodeSelector = (state: RootState) =>
  state.dropdown.crewsCode;
export const dropdownVesselCode = (state: RootState) =>
  state.dropdown.vesselCode;
export const dropdownRankCode = (state: RootState) => state.dropdown.rankCode;

export const caseDropdownSelector = (state: RootState) =>
  state.dropdown.caseDropdown;

export default dropdownSlice.reducer;
