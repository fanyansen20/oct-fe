import { useModal } from "loglines-component";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { FormikProps, useFormik } from "formik";
import AreaOfWeaknessForm from "./content/area-of-weakness-form.component";
import DeleteWeaknessNotification from "./content/delete-weakness-notification.component";
import SubmitWeaknessNotification from "./content/submit-weakness-notification.component";

import { useDispatch, useSelector } from "react-redux";
import {
  assessorCTDetailSelector,
  assessorCTParamSelector,
  aowDetail2Selector,
  aowDetailSelector,
  setAowData,
  setDetailData,
  setIsLoading,
  setData,
  setDataHeader,
  setFetchParam,
} from "../assessor-coaching-tracker.slice";
import {
  IAdminCTDetail,
  IAdminCTSummary,
  ICoachingHistory,
} from "repository/interface/adminCT.interface";
import {
  getAdminCTDetail,
  submitAow,
  submitAowDetail,
  deleteAowDetail,
  submitTrainingDetail,
  submitCrewDetail,
  searchCrewCode,
  deleteRecord,
  submitCoaching,
  submitGapAddressed,
  submitFinaliseCoaching,
  submitNewRecord,
  getAdminCT,
  getCoachingHistoryDetail,
} from "repository/adminCT.repository";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { useToast } from "context/Toast.context";
import {
  IFormAOW,
  useAOWValidation,
} from "form-validation/area-of-weakness.validation";
import { IFetchParams, IResponseData } from "common/common.interface";
import { useCoachingDetailValidation } from "form-validation/coaching-detail.validation";
import useDropdown from "common/dropdown/dropdown.service";
import {
  dropdownCoursesSelector,
  dropdownTrainingCenterSelector,
} from "common/dropdown/dropdown.slice";
import AssessmentFormModal2 from "components/assessment-modal-2.component";
import GapAddressedForm from "./content/gap-addressed-form.component";
import {
  coachingHistoryDetailSelector,
  setCoachingHistory,
} from "pages/admin-coaching-tracker/admin-coaching-tracker.slice";
import CoachingHistory from "./content/coaching-history.component";

function useAssessorDetailAssessment() {
  const nav = useNavigate();
  const dispatch = useDispatch();
  const dropdownService = useDropdown();
  const toast = useToast();
  const location = useLocation();
  const { id } = useParams();
  const [ids, setIds] = useState(location.state || null);

  // state
  const [isSubmitLoading, setIsSubmitLoading] = useState(false);
  const [isCreate, setCreate] = useState<boolean>(true);
  const [isEdit, setIsEdit] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  // selector
  const dataDetail = useSelector(assessorCTDetailSelector);
  const aowDataDetail = useSelector(aowDetailSelector);
  const fetchParam = useSelector(assessorCTParamSelector);
  const coachingHistoryDetails = useSelector(coachingHistoryDetailSelector);

  // formik
  const aowValidation = useAOWValidation();
  const formik: FormikProps<IFormAOW> = useFormik<IFormAOW>({
    validationSchema: aowValidation.formAOWSchema,
    initialValues: aowValidation.initialAOW,
    enableReinitialize: true,
    onSubmit: (values) => {
      //submitTrainingDetailForm();
    },
  });

  // formik
  const coachingDetailValidation = useCoachingDetailValidation();
  const formikDetail: FormikProps<IAdminCTDetail> = useFormik<IAdminCTDetail>({
    validationSchema: coachingDetailValidation.formCoachingSchema,
    initialValues: coachingDetailValidation.initialCoachingDetail,
    enableReinitialize: true,
    onSubmit: (values) => {
      // open the modal
      submitNotificationModalService.openModalHandling();
    },
  });

  // Modal Service
  const trainingModalService = useModal();
  const crewModalService = useModal();
  const areaOfWeaknessModalService = useModal();
  const areaOfWeaknessViewModalService = useModal();
  const areaOfWeaknessEditModalService = useModal();
  const deleteNotificationModalService = useModal();
  const deleteRecordNotificationModalService = useModal();
  const submitNotificationModalService = useModal();
  const gapAddressedModalService = useModal();
  const coachingHistoryModalService = useModal();

  const submitFinaliseCoachingForm = async () => {
    setIsSubmitLoading(true);
    try {
      let response: true | undefined | IResponseData<any>;
      response = await submitFinaliseCoaching(
        { ...fetchParam, uuid: id },
        formikDetail.values.coachingSummary ?? ""
      );

      setIsSubmitLoading(false);
      if (response?.isSuccess) {
        toast.success("Coaching Finalised", "Success!");
        loadDetailData({
          ...fetchParam,
          UserRole: "Assessor",
          uuid: id,
        });
        formik.resetForm();
      }
    } catch (error) {
      setIsSubmitLoading(false);
    }
    resetHandling();
  };

  const submitAowGapAddressedDetailForm = async (weaknessId: string) => {
    setIsSubmitLoading(true);
    const paylod = {
      gapAddress: formik.values.gapAddress
        ? formik.values.gapAddress
        : "Pending",
      remarks: formik.values.remarks,
    };
    try {
      let response: true | undefined | IFormAOW;
      response = (await submitGapAddressed(
        paylod,
        {
          weaknessId: fetchParam.weaknessId ?? "",
          coachingId: dataDetail.coachingId,
        },
        true
      )) as unknown as IFormAOW;
      //dispatch(setAowDetail(response));
      if (response) {
        loadDetailData({
          ...fetchParam,
          UserRole: "Assessor",
          uuid: id,
        });
        formik.resetForm();
      }
      setIsSubmitLoading(false);
    } catch (error) {
      setIsSubmitLoading(false);
    }
    resetHandling();
  };

  const deleteAowDetailForm = async (weaknessId: string) => {
    setIsSubmitLoading(true);
    try {
      let response: true | undefined | IResponseData<any>;
      response = (await deleteAowDetail(
        { weaknessId: weaknessId, coachingId: fetchParam.uuid },
        false
      )) as unknown as IResponseData<any>;
      if (response.isSuccess) {
        toast.success(response.message ?? "", "Success!!");
      } else {
        toast.error(response.message ?? "", "Failed!!");
      }
      // loadDetailData({
      //   ...fetchParam,
      //   UserRole: "Admin",
      //   uuid: id,
      // });
      setIsSubmitLoading(false);
      return response;
    } catch (error) {
      setIsSubmitLoading(false);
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

  const resetHandling = () => {
    formik.setValues(aowValidation.initialAOW);
  };

  const loadData = async (parameters: any) => {
    const { recountingData, ...params } = parameters;
    try {
      setLoading(true);
      const response = await getAdminCT(params, true);
      const newData = response?.data.assignedCrew as IAdminCTSummary;
      const newMeta = response?.meta as any;
      if (!response) {
        setLoading(false);
        dispatch(
          setData({
            data: [] as IAdminCTSummary,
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
        return;
      }
      dispatch(
        setData({
          data: newData,
          meta: newMeta,
        })
      );
      dispatch(
        setDataHeader({
          amountOfExpiredReport: response?.data.amountOfExpiredReport,
          totalCrew: response?.data.totalCrew,
          vesselName: response?.data.vesselName,
        })
      );
      dispatch(setDetailData({}));
      setLoading(false);
    } catch (e) {
      setLoading(false);
      const errorMessage = typeof e !== "string" ? "Something wrong" : e;
      console.error(errorMessage);
    }
  };

  const handlePagination = (values: number) => {
    loadData({
      ...fetchParam,
      pageIndex: values,
      pageSize: 20,
      role: "admin",
    });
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
        setIds(id);
        return;
      }
      dispatch(setDetailData(data));
      dispatch(setAowData(data.listAreaOfWeaknessData));
      dispatch(setIsLoading(false));

      const unsavedSummary = formikDetail.values.coachingSummary;

      const mergedData = {
        ...data,
        coachingSummary: unsavedSummary && unsavedSummary.length > 0 ? unsavedSummary : data.coachingSummary,
      };
      formikDetail.setValues(mergedData);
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
        setData(ids);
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

  const areaOfWeaknessForm = (
    <AssessmentFormModal2
      modalService={areaOfWeaknessModalService}
      title={"Area Of Weakness"}
      form={
        <AreaOfWeaknessForm
          formik={formik}
          modalService={areaOfWeaknessModalService}
          //submit={submitDi}
          isEdit={true}
        />
      }
    />
  );

  const areaOfWeaknessEditForm = (
    <AssessmentFormModal2
      modalService={areaOfWeaknessEditModalService}
      title={"Edit Area Of Weakness"}
      form={
        <AreaOfWeaknessForm
          formik={formik}
          modalService={areaOfWeaknessEditModalService}
          //submitAowDetailForm={submitAowDetailForm}
          isEdit={true}
        />
      }
    />
  );

  const areaOfWeaknessViewForm = (
    <AssessmentFormModal2
      modalService={areaOfWeaknessViewModalService}
      title={"View Area Of Weakness"}
      form={
        <AreaOfWeaknessForm
          formik={formik}
          modalService={areaOfWeaknessViewModalService}
          //submitAowDetailForm={submitAowDetailForm}
          isEdit={false}
        />
      }
    />
  );

  const deleteNotificationForm = (
    <AssessmentFormModal2
      modalService={deleteNotificationModalService}
      title={"Area Of Weakness"}
      form={
        <DeleteWeaknessNotification
          modalService={deleteNotificationModalService}
          submit={async () => {
            await deleteAowDetail(
              {
                weaknessId: fetchParam.weaknessId,
                uuid: id,
              },
              true
            );
            await loadDetailData({
              ...fetchParam,
              UserRole: "Assessor",
              uuid: id,
            });
          }}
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
          submit={async () => await deleteRecordDetailForm(ids ?? "")}
        />
      }
    />
  );

  const submitWeaknessNotification = (
    <AssessmentFormModal2
      modalService={submitNotificationModalService}
      title={"Finalise Coaching"}
      form={
        <SubmitWeaknessNotification
          modalService={submitNotificationModalService}
          submit={() => submitFinaliseCoachingForm()}
        />
      }
    />
  );

  const gapAddressedForm = (
    <AssessmentFormModal2
      modalService={gapAddressedModalService}
      title={"Gap Addressed"}
      reset={() => {
        resetHandling();
      }}
      form={
        <GapAddressedForm
          modalService={gapAddressedModalService}
          formik={formik}
          submit={submitAowGapAddressedDetailForm}
          reset={() => {
            resetHandling();
          }}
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

  useEffect(() => {
    if (!ids) {
      dispatch(setFetchParam({ ...fetchParam, coachingId: id }));
      loadDetailData({
        ...fetchParam,
        UserRole: "Assessor",
        uuid: id,
      });
    }
  }, [id]);

  return {
    trainingModalService,
    crewModalService,
    areaOfWeaknessForm,
    areaOfWeaknessModalService,
    deleteNotificationForm,
    deleteNotificationModalService,
    submitWeaknessNotification,
    submitNotificationModalService,
    areaOfWeaknessEditForm,
    areaOfWeaknessEditModalService,
    deleteAowDetailForm,
    deleteRecordDetailForm,
    deleteRecordNotificationForm,
    deleteRecordNotificationModalService,
    areaOfWeaknessViewForm,
    areaOfWeaknessViewModalService,
    gapAddressedForm,
    gapAddressedModalService,
    coachingHistoryForm,
    coachingHistoryModalService,
    loadCoachingHistoryDetail,

    formik,
    formikDetail,

    nav,
    dispatch,
    resetHandling,
    toast,

    isSubmitLoading,
    dataDetail,
    aowDataDetail,
    fetchParam,
  };
}

export default useAssessorDetailAssessment;
