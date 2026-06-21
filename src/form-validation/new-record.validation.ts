import * as Yup from 'yup'
import { formatDate } from 'loglines-component'
export interface IFormNewRecord {
    crewId: string,
    crewCode?: number | string,
    crewName?: string,
    crewRank?: string,
    courseId?: string,
    trainingCenterId?: string,
    trainingDate?: string
    dateCreated?: string
}

export const useNewRecordValidation = () => {
    // Define the schema for IFormDisposition
    const formNewRecordSchema = Yup.object().shape({
        crewCode: Yup.string()
            .matches(/^\d+$/, "Only numbers are allowed").required("Crew code is required"),
        crewName: Yup.string().required("Crew name is required"),
        crewRank: Yup.string().required("Crew rank is required"),
        courseId: Yup.string().required("Course name is required"),
        trainingCenterId: Yup.string().required("Training center is required"),
        trainingDate: Yup.string().required("Training date is required"),
        dateCreated: Yup.string(),
    })

    const initialNewRecord: IFormNewRecord = {
        crewId: '',
        crewCode: '',
        crewName: '',
        crewRank: '',
        courseId: '',
        trainingCenterId: '',
        trainingDate: '',
        dateCreated: formatDate(new Date().toString())
    }
    return {
        formNewRecordSchema,
        initialNewRecord,
    }
}
