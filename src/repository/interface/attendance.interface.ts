export interface IAttendance {
    crewId: string;
    crewCode: number;
    crewName: string;
    crewRank: string;
    checkedDate: string;
    buddyName: string;
    vesselName: string;
}

export interface IAttendanceResponse {
    message: string
    isSuccess: boolean
    data: IAttendanceData
    meta: IAttendanceMeta
}

export interface IAttendanceData {
    items: IAttendance[]
    vesselName: string
    totalCount: number
}

export interface IAttendanceMeta {
    currentPage: number
    perPage: number
    totalItems: number
    indexStart: number
    indexEnd: number
    lastPage: number
    totalPages: number
}