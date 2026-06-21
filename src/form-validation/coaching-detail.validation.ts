import { IAdminCTDetail } from "repository/interface/adminCT.interface";
import * as Yup from "yup";

export interface IFormCoachingCrewDetails {
  crewId: string;
  crewCode: string;
  crewName: string;
  crewRank: string;
}

export interface IFormCoachingTrainingDetails {
  courseId: string;
  trainingCenterId: string;
  trainingDate: string;
}

export interface IFormCoachingWeaknessDetails {
  type: string;
  areaOfWeakness: string;
  weaknessId: string
}

export const useCoachingDetailValidation = () => {
  // Define the schema for IFormDisposition
  const formCoachingSchema = Yup.object<IAdminCTDetail>().shape({
    coachingId: Yup.string(),
    coachingCode: Yup.string(),
    coachingStatus: Yup.string(),
    coachingPeriod: Yup.object().shape({
      startDate: Yup.string(),
      endDate: Yup.string().nullable(),
    }),
    coachingCreatedDate: Yup.string(),
    coachingSummary: Yup.string().required('Coaching Summary is required'),
    courseId: Yup.string(),
    courseCode: Yup.string(),
    trainingCenterId: Yup.string(),
    trainingCenter: Yup.string(),
    trainingDate: Yup.string(),
    crewId: Yup.string(),
    crewCode: Yup.number(),
    crewName: Yup.string(),
    crewRank: Yup.string(),
    onBoardDate: Yup.string(),
    offBoardDate: Yup.string(),
    crewStatus: Yup.string(),
    totalWeakness: Yup.number(),
    coachingProgress: Yup.number(),
    listAreaOfWeaknessData: Yup.array(), // You can replace `any` with a more specific type if needed
    vesselName: Yup.string(),
  });

  const initialCoachingDetail: IAdminCTDetail = {
    coachingId: "",
    coachingCode: "",
    coachingStatus: "",
    coachingPeriod: {
      startDate: "",
      endDate: "",
    },
    coachingCreatedDate: "",
    coachingSummary: "",
    courseId: "",
    courseCode: "",
    trainingCenterId: "",
    trainingCenterCode: "",
    trainingDate: "",
    crewId: "",
    crewCode: 0,
    crewName: "",
    crewRank: "",
    onBoardDate: "",
    offBoardDate: "",
    crewStatus: "",
    totalWeakness: 0.0,
    coachingProgress: 0,
    listAreaOfWeaknessData: [], // You can replace `any` with a more specific type if needed
    vesselName: "",
  };

  const formCoachingCrewDetailsValidation = Yup.object({
    crewId: Yup.string().required("Crew Id is required"),
    crewCode: Yup.string().required("Crew Code is required"),
    crewName: Yup.string().required("Crew Name is required"),
  });

  const formCoachingCrewDetailsInitialValue: IFormCoachingCrewDetails = {
    crewId: "",
    crewCode: "",
    crewName: "",
    crewRank: "",
  };

  const formCoachingTrainingDetailsValidation = Yup.object({
    courseId: Yup.string().required("Course name is required"),
    trainingCenterId: Yup.string().required("Training center is required"),
    trainingDate: Yup.string().required("Training date is required"),
  });

  const formCoachingTrainingDetailsInitialValue: IFormCoachingTrainingDetails =
    {
      courseId: "",
      trainingCenterId: "",
      trainingDate: "",
    };

  const formCoachingWeaknessDetailsValidation = Yup.object({
    type: Yup.string().required("Area is required"),
    areaOfWeakness: Yup.string().required("Area of weakness is required"),
  });

  const formCoachingWeaknessDetailsInitialValue: IFormCoachingWeaknessDetails =
    {
      type: "",
      areaOfWeakness: "",
      weaknessId: ""
    };

  return {
    formCoachingSchema,
    initialCoachingDetail,
    formCoachingCrewDetailsInitialValue,
    formCoachingCrewDetailsValidation,
    formCoachingTrainingDetailsValidation,
    formCoachingTrainingDetailsInitialValue,
    formCoachingWeaknessDetailsValidation,
    formCoachingWeaknessDetailsInitialValue,
  };
};
