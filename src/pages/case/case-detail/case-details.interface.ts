import { ICrewNameDropdownAdditionalData } from "common/dropdown/dropdown.interface";
import {
  ICaseCrewDetailsForm,
  ICaseDetailsForm,
  ICaseRemarksForm,
} from "form-validation/case-details.validation";
import { FormikProps } from "formik";
import { IDropdownItem, IUseModal } from "loglines-component";
import { Dispatch, MutableRefObject, SetStateAction } from "react";
import { IUserAuth } from "repository/interface/auth.interface";
import {
  IAdditionalCaseCrewDropdown,
  IAdditionalDropdownCategory,
} from "repository/interface/case-dropdown.interface";
import { ICaseInfo, ICrewDetails } from "repository/interface/case.interface";

export interface IUseCaseDetails {
  filterCrewDropdown: IDropdownItem<ICrewNameDropdownAdditionalData>[];
  caseDetailsModalService: IUseModal;
  crewDetailsModalService: IUseModal;
  isResolved: boolean;
  setIsResolved: Dispatch<SetStateAction<boolean>>;
  data: {
    crew: ICrewDetails;
    case: ICaseInfo;
  };
  loading: boolean;
  caseCrewDetailsFormik: FormikProps<ICaseCrewDetailsForm>;
  crewCodeDropdown: IDropdownItem<ICrewNameDropdownAdditionalData>[];
  crewNameDropdown: IDropdownItem<IAdditionalCaseCrewDropdown>[];
  crewCaseDropdownLoading: {
    name: boolean;
    code: boolean;
  };
  caseDetailsFormik: FormikProps<ICaseDetailsForm>;
  categoryDropdown: IDropdownItem<IAdditionalDropdownCategory>[];
  remarksFormik: FormikProps<ICaseRemarksForm>;
  setCaseAction: Dispatch<SetStateAction<EnumCaseActions | undefined>>;
  caseAction: EnumCaseActions | undefined;
  onClickEditCaseDetails: () => void;
  onClickEditCrewDetails: () => void;
  notificationModalService: IUseModal;
  bottomRef: MutableRefObject<HTMLDivElement | null>;
  reSendRemarks: (remarksId: string) => Promise<void>;
  submitRemarksFormDebounced: {
    (params: unknown, immediate?: boolean): Promise<void>;
    cancel(): void | undefined;
  };
  user: IUserAuth | undefined;
  submitDeleteRemarks: (remarksId: string) => Promise<void>;
  submitDeleteCase: () => Promise<void>;
  submitResolveCase: () => Promise<void>;
  remarksState: IRemarkUI[];
  submitSaveAsDraftRemark: {
    (params: void, immediate?: boolean): Promise<void>;
    cancel(): void | undefined;
  };
  loadDropdownSubCategory: (categoryId: string) => Promise<void>;
  subCategoryDropdown: IDropdownItem<undefined>[];
}

export enum EnumCaseActions {
  SAVE_AS_DRAFT_CASE = "Save as Draft Case",
  SUBMIT_CASE = "Submit Case",
  DELETE_CASE = "Delete Case",
  RESOLVE_CASE = "Resolve Case",
  ADD_REMARKS = "Add Remarks",
  RESEND_REMARKS = "Re-Send Remarks",
  UPDATE_REMARKS = "Update Remarks",
  DELETE_REMARKS = "Delete Remarks",
}

export enum EnumCaseSenderType {
  SYSTEM = "System",
  CARE_BUDDY = "Care Buddy",
}

export enum EnumRemarksSendStatus {
  SENDING,
  SENT,
  FAILED,
}

export interface IRemarkUI {
  concernId: string;
  remarks: string;
  senderName: string;
  senderType: string;
  sentAt: string;
  status: EnumRemarksSendStatus;
  isLocalValue: boolean;
}
