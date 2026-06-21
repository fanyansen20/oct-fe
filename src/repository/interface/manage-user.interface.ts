export interface IManageUser {
    userId: string,
    crewId: string,
    crewCode: 0,
    name: string,
    email: string,
    vesselName: string,
    role: string,
    lastAccess: string,
    isActive: boolean
}

export interface IManageUserDetail {
    userId: string,
    crewId: string,
    crewCode: number,
    name: string,
    email: string,
    vesselName: string,
    role: string,
    lastAccess: string,
    isActive: boolean
}

export interface IManageUserHeader {
    tabStatusData: string
    adminTotalData: number,
    assessorTotalData: number
}

export interface IManageUserRes {
    message: string,
    isSuccess: true,
    data: {
        items: IManageUser[],
        tabStatusData: string,
        adminTotalData: number,
        assessorTotalData: number
    },
    meta: IMeta
}

export interface IManageUserDetailRes {
    message: string,
    isSuccess: true,
    data: IManageUserDetail
}

export interface IMeta {
    currentPage: number,
    perPage: number,
    totalItems: number,
    indexStart: number,
    indexEnd: number,
    lastPage: number,
    totalPages: number,
}