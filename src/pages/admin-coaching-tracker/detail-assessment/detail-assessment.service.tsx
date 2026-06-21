import { useModal } from "loglines-component";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { FormikProps, useFormik } from "formik";
import AreaOfWeaknessForm from "./content/area-of-weakness-form.component";
import AssessmentFormModal2 from "components/assessment-modal-2.component";
import TrainingDetailsForm from "./content/training-details-form.component";
import CrewDetailsForm from "./content/crew-details-form.component";
import DeleteWeaknessNotification from "./content/delete-weakness-notification.component";
import SubmitWeaknessNotification from "./content/submit-weakness-notification.component";
import { useDispatch, useSelector } from "react-redux";
import {
  adminCTDetailSelector,
  adminCTParamSelector,
  aowDetailSelector,
  assessmentTrackerIsLoading,
  coachingHistoryDetailSelector,
  formCreateCrewCodeDropdownSelector,
  formCreateCrewNameDropdownSelector,
  setAowData,
  setCoachingHistory,
  setDetailData,
  setFetchParam,
  setFormCreateCrewCodeDropdown,
  setFormCreateCrewNameDropdown,
  setIsLoading,
} from "../admin-coaching-tracker.slice";
import {
  IAdminCTDetail,
  ICoachingHistory,
} from "repository/interface/adminCT.interface";
import {
  getAdminCTDetail,
  submitAow,
  submitAowDetail,
  deleteAowDetail,
  submitTrainingDetail,
  submitCrewDetail,
  deleteRecord,
  submitCoaching,
  getCoachingHistoryDetail,
} from "repository/adminCT.repository";
import { useEffect, useState } from "react";
import { useToast } from "context/Toast.context";
import {
  IFormAOW,
  useAOWValidation,
} from "form-validation/area-of-weakness.validation";
import { IFetchParams, IResponseData } from "common/common.interface";
import {
  IFormCoachingCrewDetails,
  IFormCoachingTrainingDetails,
  IFormCoachingWeaknessDetails,
  useCoachingDetailValidation,
} from "form-validation/coaching-detail.validation";
import useDropdown from "common/dropdown/dropdown.service";
import {
  dropdownCoursesSelector,
  dropdownTrainingCenterSelector,
} from "common/dropdown/dropdown.slice";
import CoachingHistory from "./content/coaching-history.component";

function useDetailAssessment() {
  const nav = useNavigate();
  const dispatch = useDispatch();
  const dropdownService = useDropdown();
  const toast = useToast();
  const location = useLocation();
  const { id } = useParams();
  const [data, setData] = useState(location.state || null);

  // state
  const [loading, setLoading] = useState(false);
  const [isSubmitLoading, setIsSubmitLoading] = useState(false);
  const [crewNameDropdownLoading, setCrewNameDropdownLoading] = useState<{
    isCodeLoading: boolean;
    isNameLoading: boolean;
  }>({
    isCodeLoading: true,
    isNameLoading: true,
  });
  const [formTypeAreaWeakness, setFormTypeAreaWeakness] = useState<
    "create" | "update" | "delete" | "view"
  >("create");

  // selector
  const dataDetail = useSelector(adminCTDetailSelector);
  const aowDataDetail = useSelector(aowDetailSelector);
  const fetchParam = useSelector(adminCTParamSelector);
  const trainingOpt = useSelector(dropdownTrainingCenterSelector);
  const coursesOpt = useSelector(dropdownCoursesSelector);
  const crewCodeDropdown = useSelector(formCreateCrewCodeDropdownSelector);
  const crewNameDropdown = useSelector(formCreateCrewNameDropdownSelector);
  const loadingPageDetails = useSelector(assessmentTrackerIsLoading);
  const coachingHistoryDetails = useSelector(coachingHistoryDetailSelector);

  // Modal Service
  const trainingModalService = useModal();
  const crewModalService = useModal();
  const areaOfWeaknessModalService = useModal();
  const areaOfWeaknessViewModalService = useModal();
  const areaOfWeaknessEditModalService = useModal();
  const deleteNotificationModalService = useModal();
  const deleteRecordNotificationModalService = useModal();
  const submitNotificationModalService = useModal();
  const coachingHistoryModalService = useModal();

  // formik
  const aowValidation = useAOWValidation();
  const formik: FormikProps<IFormAOW> = useFormik<IFormAOW>({
    validationSchema: aowValidation.formAOWSchema,
    initialValues: aowValidation.initialAOW,
    enableReinitialize: true,
    onSubmit: (values) => {
      // submitTrainingDetailForm(values);
    },
  });

  // formik
  const coachingDetailValidation = useCoachingDetailValidation();
  const formikDetail: FormikProps<IAdminCTDetail> = useFormik<IAdminCTDetail>({
    validationSchema: coachingDetailValidation.formCoachingSchema,
    initialValues: coachingDetailValidation.initialCoachingDetail,
    enableReinitialize: true,
    onSubmit: (values) => {
      // submitTrainingDetailForm();
    },
  });

  const crewDetailsFormik: FormikProps<IFormCoachingCrewDetails> =
    useFormik<IFormCoachingCrewDetails>({
      validationSchema:
        coachingDetailValidation.formCoachingCrewDetailsValidation,
      initialValues:
        coachingDetailValidation.formCoachingCrewDetailsInitialValue,
      enableReinitialize: true,
      onSubmit: (values) => {
        submitCrewDetailForm(values.crewId);
      },
    });

  const trainingDetailsFormik: FormikProps<IFormCoachingTrainingDetails> =
    useFormik<IFormCoachingTrainingDetails>({
      validationSchema:
        coachingDetailValidation.formCoachingTrainingDetailsValidation,
      initialValues:
        coachingDetailValidation.formCoachingTrainingDetailsInitialValue,
      enableReinitialize: true,
      onSubmit: (values) => {
        submitTrainingDetailForm(values);
      },
    });

  const coachingWeaknessDetailsFormik: FormikProps<IFormCoachingWeaknessDetails> =
    useFormik<IFormCoachingWeaknessDetails>({
      validationSchema:
        coachingDetailValidation.formCoachingWeaknessDetailsValidation,
      initialValues:
        coachingDetailValidation.formCoachingWeaknessDetailsInitialValue,
      enableReinitialize: true,
      onSubmit: async (values, { resetForm }) => {
        switch (formTypeAreaWeakness) {
          case "create":
            await submitAreaOfWeakness(values);
            areaOfWeaknessModalService.closeModalHandling();
            break;
          case "update":
            await updateAreaOfWeakness(values);
            areaOfWeaknessEditModalService.closeModalHandling();
            break;
        }
        resetForm();
      },
    });

  const submitAreaOfWeakness = async (data: IFormCoachingWeaknessDetails) => {
    coachingWeaknessDetailsFormik.setSubmitting(true);

    try {
      let response: true | undefined | IResponseData<any>;
      response = await submitAow(data, id ?? "");

      setIsSubmitLoading(false);
      if (response) {
        loadDetailData({
          ...fetchParam,
          UserRole: "Admin",
          uuid: id,
        });
        coachingWeaknessDetailsFormik.resetForm();
        coachingWeaknessDetailsFormik.setSubmitting(false);
      }
    } catch (error) {
      coachingWeaknessDetailsFormik.setSubmitting(false);
    }
    resetHandling();
  };

  const submitCoachingForm = async () => {
    setIsSubmitLoading(true);
    try {
      let response: true | undefined | IResponseData<any>;
      response = await submitCoaching({ ...fetchParam, uuid: id });

      if (response?.isSuccess) {
        toast.success("Coaching Submitted", "Success!");
        loadDetailData({
          ...fetchParam,
          UserRole: "Admin",
          uuid: id,
        });
      }
      setIsSubmitLoading(false);
    } catch (error) {
      setIsSubmitLoading(false);
    }
    resetHandling();
  };

  const updateAreaOfWeakness = async (values: IFormCoachingWeaknessDetails) => {
    coachingWeaknessDetailsFormik.setSubmitting(true);
    const paylod = {
      areaOfWeakness: values.areaOfWeakness,
      type: values.type,
    };
    try {
      let response: true | undefined | IFormAOW;
      response = (await submitAowDetail(
        paylod,
        { weaknessId: values.weaknessId, coachingId: dataDetail.coachingId },
        true
      )) as unknown as IFormAOW;
      //dispatch(setAowDetail(response));
      if (response) {
        loadDetailData({
          ...fetchParam,
          UserRole: "Admin",
          uuid: id,
        });
        coachingWeaknessDetailsFormik.resetForm();
        coachingWeaknessDetailsFormik.setSubmitting(false);
      }
    } catch (error) {
      coachingWeaknessDetailsFormik.setSubmitting(false);
    }
    resetHandling();
  };

  const deleteRecordDetailForm = async (weaknessId: string) => {
    setIsSubmitLoading(true);
    try {
      let response: true | undefined | IResponseData<any>;
      response = (await deleteRecord(
        { ...fetchParam, uuid: id },
        false
      )) as unknown as IResponseData<any>;
      if (response.isSuccess) {
        toast.success(response.message ?? "", "Success!!");
      }

      setIsSubmitLoading(false);
      nav(-1);
      return response;
    } catch (error) {
      setIsSubmitLoading(false);
    }
    resetHandling();
  };

  const submitTrainingDetailForm = async (
    values: IFormCoachingTrainingDetails
  ) => {
    trainingDetailsFormik.setSubmitting(true);

    // Get the date from formik values
    const trainingDateValue = values.trainingDate;

    // Add a conditional check to ensure trainingDateValue is not undefined
    if (!trainingDateValue) {
      trainingDetailsFormik.setSubmitting(false);
      return; // Exit the function if the date is not set
    }

    // Create a new Date object from the value
    const selectedDate = new Date(trainingDateValue);

    // Adjust the date to ensure it's not converted to the previous day in UTC.
    // We can set the time to a safe value like noon (12:00 PM) to avoid timezone issues.
    selectedDate.setHours(12, 0, 0, 0);

    // Format the date to a simple 'YYYY-MM-DD' string for the payload
    const formattedDate = selectedDate.toISOString().split("T")[0];

    const payload = {
      ...values,
      trainingDate: formattedDate, // Use the formatted date
    };

    try {
      let response: true | undefined | IResponseData<any>;
      response = (await submitTrainingDetail(
        payload,
        dataDetail.coachingId ?? ""
      )) as unknown as IResponseData<any>;
      if (response.isSuccess) {
        toast.success(response.message ?? "", "Success!!");
        loadDetailData({
          ...fetchParam,
          uuid: id,
        });
      }
      trainingDetailsFormik.setSubmitting(false);
      trainingDetailsFormik.resetForm();
      trainingModalService.closeModalHandling();
      return response;
    } catch (error) {
      trainingDetailsFormik.setSubmitting(false);
    }
  };

  const submitCrewDetailForm = async (crewId: string) => {
    crewDetailsFormik.setSubmitting(true);

    const payload = {
      crewId: crewId,
    };

    try {
      let response: true | undefined | IResponseData<any>;
      response = (await submitCrewDetail(
        payload,
        dataDetail.coachingId ?? ""
      )) as unknown as IResponseData<any>;
      if (response.isSuccess) {
        toast.success(response.message ?? "", "Success!!");
        loadDetailData({
          ...fetchParam,
          UserRole: "Admin",
          uuid: id,
        });
      }
      crewDetailsFormik.setSubmitting(false);
      crewDetailsFormik.resetForm();
      crewModalService.closeModalHandling();
      return response;
    } catch (error) {
      crewDetailsFormik.setSubmitting(false);
    }
  };

  const resetHandling = () => {
    formik.setValues(aowValidation.initialAOW);
  };

  const loadDetailData = async (parameters: any) => {
    const { recountingData, ...params } = parameters;
    try {
      dispatch(setIsLoading(true));
      const response = await getAdminCTDetail(params, true);
      const data = response?.data as IAdminCTDetail;
      if (!response) {
        dispatch(setIsLoading(false));
        dispatch(
          setDetailData({
            data: {} as IAdminCTDetail,
            meta: {
              page: 0,
              size: 0,
              total_data: 0,
              data_count: 0,
              total_page: 0,
              is_first: false,
              is_last: false,
              start: 0,
              end: 0,
            },
          })
        );
        dispatch(setAowData([]));
        setData(id);
        return;
      }
      dispatch(setDetailData(data));
      dispatch(setAowData(data.listAreaOfWeaknessData));
      dispatch(setIsLoading(false));
      formikDetail.setValues(data);

      // set values form training details
      trainingDetailsFormik.setValues({
        courseId: data.courseId ?? "",
        trainingCenterId: data.trainingCenterId ?? "",
        trainingDate: data.trainingDate ?? "",
      });

      // set values form crew details
      crewDetailsFormik.setValues({
        crewRank: data.crewRank ?? "",
        crewCode: data.crewCode?.toString() ?? "",
        crewName: data.crewName ?? "",
        crewId: data.crewId ?? "",
      });
    } catch (e) {
      dispatch(setIsLoading(false));
      const errorMessage = typeof e !== "string" ? "Something wrong" : e;
      console.error(errorMessage);
    }
  };

  const loadCoachingHistoryDetail = async (parameters: IFetchParams) => {
    try {
      setLoading(true);
      const response = await getCoachingHistoryDetail(parameters, true);
      const data = response?.data as ICoachingHistory[];
      if (!response) {
        setLoading(false);
        dispatch(setCoachingHistory([]));
        setData(id);
        return;
      }
      dispatch(setCoachingHistory(data));
      setLoading(false);
    } catch (e) {
      dispatch(setIsLoading(false));
      const errorMessage = typeof e !== "string" ? "Something wrong" : e;
      console.error(errorMessage);
    }
  };

  const loadFormCreateCrewDropdown = async () => {
    try {
      if (crewDetailsFormik.values.crewCode) {
        setCrewNameDropdownLoading((state) => ({
          ...state,
          isNameLoading: true,
        }));

        const response = await dropdownService.getCrewCodeWithoutSaveRedux(
          crewDetailsFormik.values.crewCode.toString()
        );
        dispatch(setFormCreateCrewCodeDropdown(response));
      }

      if (crewDetailsFormik.values.crewName) {
        setCrewNameDropdownLoading((state) => ({
          ...state,
          isCodeLoading: true,
        }));

        const response = await dropdownService.getCrewNameWithoutSaveRedux(
          crewDetailsFormik.values.crewName
        );
        dispatch(setFormCreateCrewNameDropdown(response));
      }
    } catch (e) {
      console.error(e);
    } finally {
      setCrewNameDropdownLoading({
        isNameLoading: false,
        isCodeLoading: false,
      });
    }
  };

  const trainingDetailForm = (
    <AssessmentFormModal2
      modalService={trainingModalService}
      title={"Training Details"}
      useIconClose={false}
      form={
        <TrainingDetailsForm
          formik={trainingDetailsFormik}
          data={dataDetail}
          modalService={trainingModalService}
          trainingOpt={trainingOpt}
          courseOpt={coursesOpt}
        />
      }
    />
  );

  const crewDetailForm = (
    <AssessmentFormModal2
      modalService={crewModalService}
      title={"Crew Details"}
      useIconClose={false}
      form={
        <CrewDetailsForm
          formik={crewDetailsFormik}
          data={dataDetail}
          modalService={crewModalService}
          crewNameDropdown={crewNameDropdown}
          crewCodeDropdown={crewCodeDropdown}
          dropdownLoading={crewNameDropdownLoading}
        />
      }
    />
  );

  const areaOfWeaknessForm = (
    <AssessmentFormModal2
      modalService={areaOfWeaknessModalService}
      title={"Area Of Weakness"}
      useIconClose={false}
      form={
        <AreaOfWeaknessForm
          formik={coachingWeaknessDetailsFormik}
          modalService={areaOfWeaknessModalService}
          isEdit={true}
          formType={"create"}
          setFormTypeAreaWeakness={setFormTypeAreaWeakness}
        />
      }
    />
  );

  const areaOfWeaknessEditForm = (
    <AssessmentFormModal2
      modalService={areaOfWeaknessEditModalService}
      title={"Edit Area Of Weakness"}
      useIconClose={false}
      form={
        <AreaOfWeaknessForm
          formik={coachingWeaknessDetailsFormik}
          modalService={areaOfWeaknessEditModalService}
          isEdit={true}
          formType={"update"}
          setFormTypeAreaWeakness={setFormTypeAreaWeakness}
        />
      }
    />
  );

  const areaOfWeaknessViewForm = (
    <AssessmentFormModal2
      modalService={areaOfWeaknessViewModalService}
      title={"View Area Of Weakness"}
      useIconClose={false}
      form={
        <AreaOfWeaknessForm
          formik={coachingWeaknessDetailsFormik}
          modalService={areaOfWeaknessViewModalService}
          isEdit={false}
          formType={"delete"}
          setFormTypeAreaWeakness={setFormTypeAreaWeakness}
        />
      }
    />
  );

  const deleteNotificationForm = (
    <AssessmentFormModal2
      modalService={deleteNotificationModalService}
      title={"Area Of Weakness"}
      useIconClose={false}
      form={
        <DeleteWeaknessNotification
          modalService={deleteNotificationModalService}
          submit={async () => {
            setIsSubmitLoading(true);
            await deleteAowDetail(
              {
                weaknessId: fetchParam.weaknessId,
                uuid: id,
              },
              true
            );
            await loadDetailData({
              ...fetchParam,
              UserRole: "Admin",
              uuid: id,
            });
            setIsSubmitLoading(false);
          }}
          isLoading={isSubmitLoading}
        />
      }
    />
  );

  const deleteRecordNotificationForm = (
    <AssessmentFormModal2
      modalService={deleteRecordNotificationModalService}
      title={"Delete Record"}
      form={
        <DeleteWeaknessNotification
          modalService={deleteRecordNotificationModalService}
          submit={async () => {
            setIsSubmitLoading(true);
            await deleteRecordDetailForm(data ?? "");
            setIsSubmitLoading(false);
          }}
          isLoading={isSubmitLoading}
        />
      }
    />
  );

  const submitWeaknessNotification = (
    <AssessmentFormModal2
      modalService={submitNotificationModalService}
      title={"Submit Record"}
      form={
        <SubmitWeaknessNotification
          modalService={submitNotificationModalService}
          submit={() => submitCoachingForm()}
          isLoading={isSubmitLoading}
        />
      }
    />
  );

  const coachingHistoryForm = (
    <AssessmentFormModal2
      modalService={coachingHistoryModalService}
      title={"Remarks History"}
      className="lg:w-[800px] w-[90%]"
      useIconClose={false}
      form={
        <CoachingHistory data={coachingHistoryDetails} isLoading={loading} />
      }
    />
  );

  useEffect(() => {
    dropdownService.getCourse();
    dropdownService.getTraining();
  }, []);

  // handle crew dropdown in crew-details-form
  useEffect(() => {
    // handle load crew name dropdown
    if (
      crewDetailsFormik.values.crewCode ||
      crewDetailsFormik.values.crewName
    ) {
      const handler = setTimeout(() => {
        loadFormCreateCrewDropdown();
      }, 500);

      return () => {
        clearTimeout(handler);
      };
    }
  }, [crewDetailsFormik.values.crewCode, crewDetailsFormik.values.crewName]);

  useEffect(() => {
    if (!data) {
      dispatch(setFetchParam({ ...fetchParam, coachingId: id }));
      loadDetailData({
        ...fetchParam,
        UserRole: "Admin",
        uuid: id,
      });
    }
  }, [id]);

  return {
    trainingModalService,
    trainingDetailForm,
    crewDetailForm,
    crewModalService,
    areaOfWeaknessForm,
    areaOfWeaknessModalService,
    deleteNotificationForm,
    deleteNotificationModalService,
    submitWeaknessNotification,
    submitNotificationModalService,
    areaOfWeaknessEditForm,
    areaOfWeaknessEditModalService,
    deleteRecordNotificationForm,
    deleteRecordNotificationModalService,
    areaOfWeaknessViewForm,
    coachingHistoryForm,
    coachingHistoryModalService,
    loadCoachingHistoryDetail,
    nav,
    dispatch,
    toast,
    formik,
    formikDetail,
    dataDetail,
    aowDataDetail,
    isSubmitLoading,
    fetchParam,
    loadingPageDetails,
    coachingWeaknessDetailsFormik,
  };
}

export default useDetailAssessment;
