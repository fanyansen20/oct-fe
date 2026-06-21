import { PayloadAction, createSlice } from "@reduxjs/toolkit";
import { IResponseRawData } from "common/common.interface";
import { convertRawMetaToMeta3 } from "common/common.service";
import { initialMeta } from "common/common.static";
import { IDropdownItem, IMeta3 } from "loglines-component";
import {
  ICaseDetails,
  ICaseInfo,
  ICaseList,
  ICrewDetails,
} from "repository/interface/case.interface";
import { RootState } from "store";

interface ICase {
  case: {
    data: ICaseList;
    meta: IMeta3;
    dropdowns: {
      crewCase: IDropdownItem[];
      crewRank: IDropdownItem[];
    };
  };
  caseDetails: {
    data: {
      crew: ICrewDetails;
      case: ICaseInfo;
    };
  };
}
export const initialState: ICase = {
  case: {
    data: {
      items: [],
      vesselName: "",
      totalCount: 0,
    },
    meta: initialMeta,
    dropdowns: {
      crewCase: [],
      crewRank: [],
    },
  },
  caseDetails: {
    data: {
      crew: {
        crewId: "",
        crewCode: 0,
        crewName: "",
        crewRank: "",
        crewRankId: "",
      },
      case: {
        caseCode: "",
        caseVisibility: "",
        subject: "",
        category: "",
        categoryId: "",
        stageStatus: "",
        caseCreatedDate: "",
        isResolved: true,
        createdBy: "",
        subCategory: "",
        subCategoryId: ""
      },
    },
  },
};

const caseSlice = createSlice({
  name: "case",
  initialState,
  reducers: {
    setCaseList(state, action: PayloadAction<IResponseRawData<ICaseList>>) {
      const { data, meta } = action.payload;

      // convert meta to IMeta3
      const normalizedMeta = convertRawMetaToMeta3(meta);

      state.case.data = data;
      state.case.meta = normalizedMeta;
    },
    setCrewCaseDropdown(state, action: PayloadAction<IDropdownItem[]>) {
      state.case.dropdowns.crewCase = action.payload;
    },
    setCrewRankCaseDropdown(state, action: PayloadAction<IDropdownItem[]>) {
      state.case.dropdowns.crewRank = action.payload;
    },

    // segment details
    setCaseDetailsData(state, action: PayloadAction<ICaseDetails>) {
      const { crew, case: caseInfo } = action.payload;

      const data: {
        crew: ICrewDetails;
        case: ICaseInfo;
      } = {
        crew,
        case: caseInfo,
      };

      state.caseDetails.data = data;
    },
  },
});

export const caseSelector = (state: RootState) => state.case.case;
export const caseDetailsSelector = (state: RootState) => state.case.caseDetails;

export const {
  setCaseList,
  setCrewCaseDropdown,
  setCaseDetailsData,
  setCrewRankCaseDropdown,
} = caseSlice.actions;

export default caseSlice.reducer;
