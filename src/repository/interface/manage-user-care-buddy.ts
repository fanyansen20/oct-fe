import { IMeta3 } from "loglines-component"

export interface IManageUserBuddy {
    userId: string,
    crewId: string,
    crewCode: number,
    name: string,
    email: string,
    role: string,
    lastAccess: string,
    isActive: boolean,
    vesselName: string,
    isCrewActive: boolean,
    crewName: string,
    crewRank: string,
}

export interface IManageUserBuddyDetail {
    userId: string,
    crewId: string,
    crewCode: number | undefined,
    name: string,
    email: string,
    role: string,
    lastAccess: string,
    isActive: boolean,
    vesselName: string,
    isCrewActive: boolean,
    crewName: string,
    crewRank: string,
  }

export interface IManageUserBuddyHeader {
    tabStatusData: string
    adminTotalData: number,
    regularTotalData: number
}

export interface IManageUserBuddyRes {
    message: string,
    isSuccess: true,
    data: {
        items: IManageUserBuddy[],
        tabStatusData: string,
        adminTotalData: number,
        regularTotalData: number
    },
    meta: IMeta3
}

export interface IManageUserBuddyDetailRes {
    message: string,
    isSuccess: true,
    data: IManageUserBuddyDetail
}

export interface IMetaCustom {
    currentPage: number,
    perPage: number,
    totalItems: number,
    indexStart: number,
    indexEnd: number,
    lastPage: number,
    totalPages: number
}
