import { IResponseData } from "common/common.interface";
import { octEndpoints } from "endpoints/oct.endpoint";
import { IDropdownItem } from "loglines-component";
import {
  IAdditionalCaseCrewDropdown,
  IAdditionalDropdownCategory,
} from "./interface/case-dropdown.interface";
import { fetch, errorAxiosToast2 } from "common/common.service";

export const getCaseCrewDropdown = async (params?: {
  crewCode?: number;
  crewName?: string;
}) => {
  try {
    const endpoint = `${octEndpoints.case.crewDropdown}`;
    const response = await fetch<
      IResponseData<IDropdownItem<IAdditionalCaseCrewDropdown>[]>,
      string
    >({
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

export const getCaseCategoryDropdown = async (categoryName?: string) => {
  try {
    const endpoint = `${octEndpoints.case.categoryDropdown}`;
    const response = await fetch<
      IResponseData<IDropdownItem<IAdditionalDropdownCategory>[]>,
      string
    >({
      endpoint: endpoint,
      params: {
        categoryName,
      },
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
