import * as Yup from 'yup'
import { formatDate } from 'loglines-component'
export interface ISetupAccountAdminForm {
    role: string,
    name: string,
    email: string,
    password: string,
    confirmPassword: string
}

export interface ISetupAccountAssessorForm {
    crewCode: string,
    email: string,
    newPassword: string,
    confirmPassword: string
}

export interface IResetPasswordForm {
    newPassword: string,
    confirmPassword: string,
}

export interface IEditAdminForm {
    role: string,
    name: string,
    email: string,
}

export interface IEditAssessorForm {
    crewCode: string
    name: string
    email: string
}

export interface ISetStatus {
    isActive: boolean | null
}

export const useSetupAccountAdminValidation = () => {
    const setupAccountAdminSchema = Yup.object().shape({
        role: Yup.string().required(),
        name: Yup.string().required(),
        email: Yup.string().required(),
        password: Yup.string().required(),
        confirmPassword: Yup.string().required()
    })

    const setupAccountAdminInitial: ISetupAccountAdminForm = {
        role: '',
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
    }
    return {
        setupAccountAdminSchema,
        setupAccountAdminInitial,
    }
}

export const useSetupAccountAssessorValidation = () => {
    const setupAccountAssessorSchema = Yup.object().shape({
        crewCode: Yup.string().required(),
        email: Yup.string().required(),
        newPassword: Yup.string().required(),
        confirmPassword: Yup.string().required()
    })

    const setupAccountAssesorInitial: ISetupAccountAssessorForm = {
        crewCode: '',
        email: '',
        newPassword: '',
        confirmPassword: ''
    }
    return {
        setupAccountAssessorSchema,
        setupAccountAssesorInitial,
    }
}

export const useResetPasswordValidation = () => {
    // Define the schema for IFormDisposition
    const resetPasswordSchema = Yup.object().shape({
        newPassword: Yup.string().required(),
        confirmPassword: Yup.string().required(),
    })

    const resetPasswordInitial: IResetPasswordForm = {
        newPassword: '',
        confirmPassword: '',
    }
    return {
        resetPasswordSchema,
        resetPasswordInitial,
    }
}

export const useEditAdminValidation = () => {
    // Define the schema for IFormDisposition
    const editAdminSchema = Yup.object().shape({
        email: Yup.string().required(),
    })

    const editAdminInitial: IEditAdminForm = {
        role: '',
        name: '',
        email: ''
    }
    return {
        editAdminSchema,
        editAdminInitial,
    }
}

export const useEditAssessorValidation = () => {
    // Define the schema for IFormDisposition
    const editAssessorSchema = Yup.object().shape({
        crewCode: Yup.string().required(),
        name: Yup.string().required(),
        email: Yup.string().required(),
    })

    const editAssessorInitial: IEditAssessorForm = {
        crewCode: '',
        name: '',
        email: ''
    }
    return {
        editAssessorSchema,
        editAssessorInitial,
    }
}

export const useSetStatusValidation = () => {
    // Define the schema for IFormDisposition
    const setStatusSchema = Yup.object().shape({
        isActive: Yup.boolean().required()
    })

    const setStatusInitial: ISetStatus= {
        isActive: null
    }
    return {
        setStatusSchema,
        setStatusInitial,
    }
}
