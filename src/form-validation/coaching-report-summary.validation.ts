import * as Yup from 'yup'
export interface IAdminSummaryFilter {
    startDate?: string,
    endDate?: string,
}

export const useCoachingReportFilterValidation = () => {
    // Define the schema for IFormDisposition
    const adminFilterSchema = Yup.object().shape({
        startDate: Yup.string().required(),
        endDate: Yup.string().required(),
    })

    const initialAdminFilter: IAdminSummaryFilter = {
        startDate: '01/2025',
        endDate: '12/2025',
    }
    
    return {
        adminFilterSchema,
        initialAdminFilter,
    }
}
