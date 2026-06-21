import * as Yup from 'yup'
import { formatDate, IDropdownItem } from 'loglines-component'
export interface IFormUserCrewBuddy {
    crewCode: string,
    crewName: string,
    email?: string
    role?: IDropdownItem
}

export const useUserCrewBuddyValidation = () => {
    // Define the schema for IFormDisposition
    const formUserBuddySchema= Yup.object().shape({
        crewCode: Yup.string().required('Crew ID is required'),
        crewName: Yup.string().required('Name is required'),
        email: Yup.string().email(),
        role: Yup.mixed<IDropdownItem>().nullable(),
    })

    const initialformUserBuddy: IFormUserCrewBuddy = {
        crewCode: '',
        crewName: '',
        email: '',
        role: undefined
    }
    
    return {
        formUserBuddySchema,
        initialformUserBuddy,
    }
}
