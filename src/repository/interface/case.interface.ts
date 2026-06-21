export interface IFetchParamCase {
  PageNumber: number;
  PageSize: number;
  StartDate: string;
  EndDate: string;
  CrewIds?: string[];
  RankIds?: string[];
  VesselIds?: string[];
  BuddyCrewIds?: string[];
}

export interface IExportCaseParams {
  UtcNow: string;
  OffSetMinutes: number;
  StartDate: string;
  EndDate: string;
  CrewIds?: string[];
  RankIds?: string[];
  VesselIds?: string[];
  BuddyCrewIds?: string[];
}

export interface ICaseList {
  items: {
    caseId: string;
    caseCode: string;
    subject: string;
    crewCode: number;
    crewName: string;
    crewRank: string;
    consultationDate: string;
    resolveDate: string;
    caseCategory: string;
    caseSubCategory: string;
    isResolved: true;
    buddyName: string;
    vesselName: string;
    listRemarks: {
      concernId: string;
      senderName: string;
      remarks: string;
      sentAt: string;
      updatedAt: string;
      senderType: string;
    }[];
    stageStatus: string;
  }[];
  vesselName: string;
  totalCount: number;
}

export interface ICaseDetails {
  crew: ICrewDetails;
  case: ICaseInfo;
  concerns: ICaseConcern[];
}

export interface ICrewDetails {
  crewId: string;
  crewCode: number;
  crewName: string;
  crewRank: string;
  crewRankId: string;
}

export interface ICaseInfo {
  caseCode: string;
  caseVisibility: string;
  subject: string;
  category: string;
  categoryId: string;
  stageStatus: string;
  caseCreatedDate: string;
  isResolved: boolean;
  createdBy: string;
  subCategory: string;
  subCategoryId: string;
}

export interface ICaseConcern {
  concernId: string;
  senderName: string;
  remarks: string;
  sentAt: string;
  updatedAt?: string;
  senderType: string;
}
export interface ICreateCasePayload {
  crewId: string;
  isPrivate: boolean;
  subject: string;
  categoryId: string;
  subCategoryId: string;
}

export interface ICreateCaseResponse {
  isExists: boolean;
  caseCode: string;
  caseId: string;
}

export interface IUpdateCaseDetailsPayload {
  subject: string;
  categoryId: string;
  subCategoryId: string;
  isPrivate: boolean;
}
