import { formatDateTime } from "common/common.service";
import { IMonthRange } from "components/month-picker/month-year-picker.component";
import * as Yup from "yup";

export interface IFormCreateCaseForm {
  crewId: string;
  crewName: string;
  crewRank: string;
  crewCode: string;
  isPrivate: boolean;
  subject: string;
  categoryId: string;
  subCategoryId: string;
  date: string;
}

export interface IFilterCaseForm {
  PageNumber: number;
  PageSize: number;
  MonthRange: IMonthRange;
  CrewIds?: string[];
  RankIds?: string[];
  VesselIds?: string[];
  BuddyCrewIds?: string[];
}

export const useCaseFormik = () => {
  const validationCaseFilterSummary = Yup.object<IFilterCaseForm>().shape({
    MonthRange: Yup.object({
      start: Yup.object({
        month: Yup.number().min(0).max(11).required("Start month is required"),
        year: Yup.number().required("Start year is required"),
      }).required(),

      end: Yup.object({
        month: Yup.number().min(0).max(11).required("End month is required"),
        year: Yup.number().required("End year is required"),
      }).required(),
    })
      .required()
      .test("max-1-year", "Month range cannot exceed 1 year", (value) => {
        if (!value?.start || !value?.end) return true; // let required rules handle it

        const startIndex = value.start.year * 12 + value.start.month;
        const endIndex = value.end.year * 12 + value.end.month;

        // allow up to 12 months (inclusive)
        return endIndex - startIndex <= 11;
      }),
  });

  const validationCreateCase = Yup.object().shape({
    crewName: Yup.string().required("Crew name is required"),
    crewCode: Yup.string().required("Crew ID is required"),
    subject: Yup.string().required("Subject  is required"),
    categoryId: Yup.string().required("Category  is required"),
    subCategoryId: Yup.string().required("Sub category  is required"),
  });

  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth();

  // go back 6 months
  const sixMonthsAgo = new Date(currentYear, currentMonth - 6, 1);

  const initialValueCaseFilterSummary: IFilterCaseForm = {
    PageNumber: 1,
    PageSize: 20,
    MonthRange: {
      start: {
        month: sixMonthsAgo.getMonth(),
        year: sixMonthsAgo.getFullYear(),
      },
      end: {
        month: currentMonth,
        year: currentYear,
      },
    },
  };

  const initialValueCreateCaseForm: IFormCreateCaseForm = {
    crewId: "",
    isPrivate: false,
    subject: "",
    categoryId: "",
    crewRank: "",
    crewName: "",
    crewCode: "",
    date: formatDateTime(now.toISOString()),
    subCategoryId: "",
  };

  return {
    initialValueCaseFilterSummary,
    validationCaseFilterSummary,
    validationCreateCase,
    initialValueCreateCaseForm,
  };
};
