import { IFetchParams, IResponseData } from "common/common.interface"
import { octEndpoints } from "endpoints/oct.endpoint"
import { fetch } from 'common/common.service'
import { IRCrewNameDropdownAdditionalData, IRCrewNameDropdownPayload, IRDropdownResponse } from "./interface/dropdown.interface"
import { IDropdownItem } from "loglines-component"
import { IAdditionalCaseCrewDropdown } from "./interface/case-dropdown.interface"

export const fetchTrainingCenter = async (trainingCenterName?: string) => {
    try {
        const response = await fetch<IResponseData<IDropdownItem[]>, IFetchParams>({
            endpoint: octEndpoints.coaching.trainingDropdown,
            params: {
                trainingCenterName
            },
        })
        return response
    } catch (error: unknown) {
        console.error(error)
        return undefined
    }
}

export const fetchCourse = async (courseName?: string) => {
    try {
        const response = await fetch<IResponseData<IDropdownItem[]>, IFetchParams>({
            endpoint: `${octEndpoints.coaching.courseDropdown}`,
            params: {
                courseName
            },
        })     
        return response
    } catch (error: unknown) {
        console.error(error)
        return undefined
    }
}

export const fetchCrewName = async (crewName: string) => {
    try {
        const response = await fetch<IResponseData<IDropdownItem[]>, IFetchParams>({
            endpoint: `${octEndpoints.crew.crewDropdown}`,
            params: {CrewName: crewName},
        })
        return response
    } catch (error: unknown) {
        console.error(error)
        return undefined
    }
}

export const fetchCrewNameDropdown = async (payload: IRCrewNameDropdownPayload) => {
    try {
        const response = await fetch<IResponseData<IRDropdownResponse<IRCrewNameDropdownAdditionalData>[]>, IFetchParams>({
            endpoint: `${octEndpoints.crew.crewDropdown}`,
            params: payload,
        })
        return response
    } catch (error: unknown) {
        console.error(error)
        return undefined
    }
}

export const fetchCrewCode = async (crewCode: string) => {
    try {
        const response = await fetch<IResponseData<IDropdownItem[]>, IFetchParams>({
            endpoint: `${octEndpoints.crew.crewDropdown}`,
            params: {CrewCode: crewCode}
        })
        return response
    } catch (error: unknown) {
        console.error(error)
        return undefined
    }
}

export const fetchVessel = async (vesselName?: string) => {
    try {
        const response = await fetch<IResponseData<any[]>, IFetchParams>({
            endpoint: `${octEndpoints.coaching.vesselDropdown}`,
            params: {vesselName}
        })
        return response
    } catch (error: unknown) {
        console.error(error)
        return undefined
    }
}

export const fetchRank = async (rankName?: string) => {
    try {
        const response = await fetch<IResponseData<any[]>, IFetchParams>({
            endpoint: `${octEndpoints.coaching.rankDropdown}`,
            params: {rankName}
        })
        return response
    } catch (error: unknown) {
        console.error(error)
        return undefined
    }
}

export const fetchBuddyName = async (crewName?: string, crewCode?: number) => {
    try {
        const response = await fetch<IResponseData<IDropdownItem<IAdditionalCaseCrewDropdown>[]>, any>({
            endpoint: `${octEndpoints.case.buddyCrewDropdown}`,
            params: {
                crewName, 
                crewCode
            }
        })
        return response
    } catch (error: unknown) {
        console.error(error)
        return undefined
    }
}