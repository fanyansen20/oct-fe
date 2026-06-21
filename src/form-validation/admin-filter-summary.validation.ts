import * as Yup from 'yup'
export interface IAdminSummaryFilter {
    startDate?: string | undefined,
    endDate?: string | undefined,
    userRole?: string | undefined,
    crewId?: string | undefined,
    ranksId?: string | undefined,
    courseId?: string | undefined,
    trainingCenterId?: string | undefined,
    vesselId?: string | undefined,
}

export const useAdminFilterValidation = () => {
    // Define the schema for IFormDisposition
    const adminFilterSchema = Yup.object().shape({
        startDate: Yup.string(),
        endDate: Yup.string(),
        userRole: Yup.string(),
        crewId: Yup.string(),
        ranksId: Yup.string(),
        courseId: Yup.string(),
        trainingCenterId: Yup.string(),
        vesselId: Yup.string(),
    })

    const initialAdminFilter: IAdminSummaryFilter = {
        startDate: undefined,
        endDate: undefined,
        userRole: undefined,
        crewId: undefined,
        ranksId: undefined,
        courseId: undefined,
        trainingCenterId: undefined,
        vesselId: undefined,
    }
    return {
        adminFilterSchema,
        initialAdminFilter,
    }
}
