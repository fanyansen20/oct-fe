import * as Yup from 'yup'
import { formatDate, IDropdownItem } from 'loglines-component'
export interface IFormNewUserCrewBuddy {
    crewId: string,
    crewName?: string,
    email?: string
    date?: string
    private?: boolean
    text?: string
    role?: IDropdownItem
}

export const useNewUserCrewBuddyValidation = () => {
    // Define the schema for IFormDisposition
    const formNewUserCrewBuddySchema= Yup.object().shape({
        crewId: Yup.string(),
        crewName: Yup.string(),
        email: Yup.string().email(),
        text: Yup.string(),
        role: Yup.mixed<IDropdownItem>().nullable(),
    })

    const initialNewUserCrewBuddy: IFormNewUserCrewBuddy = {
        crewId: '',
        crewName: '',
        email: '',
        date: '15 May 2025',
        private: undefined,
        text: '',
        role: undefined
    }
    
    return {
        formNewUserCrewBuddySchema,
        initialNewUserCrewBuddy,
    }
}
