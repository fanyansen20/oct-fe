
export interface IAdminCTSummary {
  coachingId?: string,
  crewId?: string,
  crewCode?: string,
  crewName?: string,
  crewRank?: string,
  crewRankName?: string,
  courseCode?: string,
  coachingPeriod?: {
    startDate?: string,
    endDate?: string,
  },
  trainingDate?: string,
  offboardDate?: string,
  coachingStatus?: string,
  trainingCenter?: string,
  vesselName?: string
  coachingProgress?: string
  coachingStartedAt?: string
  coachingFinishedAt?: string
  crewFullName?: string
  totalWeakness?: number
  assessorName?: string
}

export interface IAdminCTSummaryHeader {
  amountOfExpiredReport?: string,
  totalCrew?: string,
  vesselName?: string
}

export interface IExportHeader {
  amountOfExpiredReport?: number,
  totalCoaching?: number,
  totalCoachingCompleted?: number,
  dateFrom?: string,
  dateTo?: string,
  currentDate?: string
}

export interface IAdminCTDetail {
  assessedStatus?: string;
  lastAssessedBy?: any;
  trainingCenterCode?: any;
  coachingId?: string;
  coachingCode?: string;
  coachingStatus?: string;
  coachingPeriod?: {
    startDate?: string | null;
    endDate?: string | null;
  };
  coachingCreatedDate?: string;
  coachingSummary?: string | null;
  courseId?: string;
  courseCode?: string;
  trainingCenterId?: string;
  trainingDate?: string;
  crewId?: string;
  crewCode?: number;
  crewName?: string;
  crewRank?: string;
  onBoardDate?: string;
  offBoardDate?: string;
  crewStatus?: string | null;
  totalWeakness?: number;
  coachingProgress?: number;
  listAreaOfWeaknessData?: AOWList[]; // You can replace `any` with a more specific type if needed
  vesselName?: string
}

export interface AOWList {
  coachingWeaknessId?: string,
  areaOfWeakness?: string,
  area?: string,
  gapAddressed?: string,
  remarks?: string,
  latestAssessor?: string,
  vessel?: string,
  lastUpdate?: string,
}

export interface ICoachingHistory {
  time?: string,
  assessor?: string,
  gapAddressed?: string,
  remarks?: string,
}