import { ICrewNameDropdownAdditionalData } from "common/dropdown/dropdown.interface";
import { IFilterCaseForm, IFormCreateCaseForm } from "form-validation/case.validation";
import { FormikProps } from "formik";
import { IDropdownItem, IMeta3, IUseModal } from "loglines-component";
import { IUserAuth } from "repository/interface/auth.interface";
import {
  IAdditionalCaseCrewDropdown,
  IAdditionalDropdownCategory,
} from "repository/interface/case-dropdown.interface";
import {
  ICaseList,
  ICreateCasePayload,
  IFetchParamCase,
} from "repository/interface/case.interface";

export type BadgesType =
  | "access barriers and external factors"
  | "work and financial stressors"
  | "substance use and addiction"
  | "social and relational factors"
  | "psychological and emotional factors"
  | "resolved"
  | "unresolved"
  | "draft"
  | "other";

export interface BadgeProps {
  badges: BadgesType;
  label: string;
}

export interface IUseCase {
  createCaseFormik: FormikProps<IFormCreateCaseForm>;
  filterCrewDropdown: IDropdownItem<ICrewNameDropdownAdditionalData>[];
  newCaseModalService: IUseModal;
  loadOptionDropdownAsyncFilter: (
    filterType: string,
    inputValue?: string | undefined,
  ) => Promise<IDropdownItem<any>[] | undefined>;
  data: ICaseList;
  meta: IMeta3;
  loading: boolean;
  user: IUserAuth | undefined;
  filterSummaryFormik: FormikProps<IFilterCaseForm>;
  crewNameDropdown: IDropdownItem<IAdditionalCaseCrewDropdown>[];
  crewRankDropdown: IDropdownItem<undefined>[];
  handlePagination: (pageNumber: number) => void;
  categoryDropdown: IDropdownItem<IAdditionalDropdownCategory>[];
  crewCodeDropdown: IDropdownItem<ICrewNameDropdownAdditionalData>[];
  crewCaseDropdownLoadiong: {
    name: boolean;
    code: boolean;
  };
  vesselCode: IDropdownItem<ICrewNameDropdownAdditionalData>[];
  crewsName: IDropdownItem<ICrewNameDropdownAdditionalData>[];
  crewsCode: IDropdownItem<ICrewNameDropdownAdditionalData>[];
  submitExportCaseToExcel: {
    (params: unknown, immediate?: boolean): Promise<void>;
    cancel(): void | undefined;
  };
  buddyNameDropdown: IDropdownItem<IAdditionalCaseCrewDropdown>[];
  loadDropdownSubCategory: (categoryId: string) => Promise<void>;
  subCategoryDropdown: IDropdownItem<undefined>[];
}

export enum EnumCaseStatus {
  DRAFT = "Draft",
  UNRESOLVED = "Unresolved",
  RESOLVED = "Resolved",
}
