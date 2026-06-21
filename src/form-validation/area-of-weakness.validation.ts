import * as Yup from 'yup'
export interface IFormAOW {
    type?: string,
    area?: string,
    areaOfWeakness?: string,
    coachingWeaknessId?: string
    weaknessId?: string
    gapAddress?: string
    gapAddressed?: string
    remarks?: string
    courseId?: string
    trainingCenterId?: string
    trainingDate?: string
}

export const useAOWValidation = () => {
    // Define the schema for IFormDisposition
    const formAOWSchema = Yup.object().shape({
        type: Yup.string().required(),
        area: Yup.string(),
        areaOfWeakness: Yup.string().required(),
        coachingWeaknessId: Yup.string(),
        weaknessId: Yup.string(),
        gapAddress: Yup.string(),
        gapAddressed: Yup.string(),
        remarks: Yup.string(),
        courseId: Yup.string(),
        trainingCenterId: Yup.string(),
        trainingDate: Yup.string(),
    })
    const initialAOW: IFormAOW = {
        type: '',
        area: '',
        areaOfWeakness: '',
        coachingWeaknessId: '',
        weaknessId: '',
        gapAddress: 'Pending',
        gapAddressed: 'Pending',
        remarks: '',
        courseId: '',
        trainingCenterId: '',
        trainingDate: '',
    }
    return {
        formAOWSchema,
        initialAOW,
    }
}
