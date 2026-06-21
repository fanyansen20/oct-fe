import * as Yup from "yup";

export interface ICaseCrewDetailsForm {
  crewId: string;
  crewName: string;
  crewRank: string;
  crewCode: string;
}

export interface ICaseDetailsForm {
  isPrivate: boolean;
  date: string;
  subject: string;
  categoryId: string;
  subCategoryId: string;
}

export interface ICaseRemarksForm {
  remarks: string;
  remarksId: string;
}

export const useCaseDetailsFormik = () => {
  const validationCaseCrewForm = Yup.object().shape({
    crewName: Yup.string().required("Crew name is required"),
    crewId: Yup.string().required("Crew ID is required"),
  });

  const validationCaseForm = Yup.object().shape({
    subject: Yup.string().required("Subject is required"),
    categoryId: Yup.string().required("Category is required"),
    subCategoryId: Yup.string().required("Sub category is required"),
  });

  const validationCaseRemarksForm = Yup.object().shape({
    remarks: Yup.string().required("Remarks cannot be empty"),
  });

  const initialValueCaseCrewForm: ICaseCrewDetailsForm = {
    crewId: "",
    crewName: "",
    crewRank: "",
    crewCode: "",
  };

  const initialValueCaseForm: ICaseDetailsForm = {
    isPrivate: false,
    date: "",
    subject: "",
    categoryId: "",
    subCategoryId: "",
  };

  const initialValueCaseRemarksForm: ICaseRemarksForm = {
    remarks: "",
    remarksId: "",
  };

  return {
    validationCaseCrewForm,
    initialValueCaseCrewForm,
    initialValueCaseForm,
    validationCaseForm,
    validationCaseRemarksForm,
    initialValueCaseRemarksForm,
  };
};
