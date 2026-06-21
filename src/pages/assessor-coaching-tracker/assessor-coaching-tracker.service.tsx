import { FormikProps, useFormik } from "formik";
import { useModal } from "loglines-component";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  assessorCTDataHeaderSelector,
  assessorCTDataSelector,
  assessorCTMetaSelector,
  assessorCTParamSelector,
  filterCrewDropdownSelector,
  setAowDetail,
  setData,
  setDataHeader,
  setDetailData,
  setFetchParam,
  setFilterCrewDropdown,
} from "../assessor-coaching-tracker/assessor-coaching-tracker.slice";
import {
  IFormNewRecord,
  useNewRecordValidation,
} from "form-validation/new-record.validation";
import useDropdown from "common/dropdown/dropdown.service";
import { IAdminCTSummary } from "repository/interface/adminCT.interface";
import { getAdminCT, submitNewRecord } from "repository/adminCT.repository";
import { IResponseData } from "common/common.interface";
import {
  IAdminSummaryFilter,
  useAdminFilterValidation,
} from "form-validation/admin-filter-summary.validation";
import AssessmentFormModal from "pages/admin-coaching-tracker/components/assessment-modal.component";
import CreateForm from "pages/admin-coaching-tracker/create-form/create-form.component";

const useAssessorCT = () => {
  const dispatch = useDispatch();
  const nav = useNavigate();

  const modalService = useModal();
  const dropdownService = useDropdown();

  // selector
  const fetchParam = useSelector(assessorCTParamSelector);
  const ctAssessorData = useSelector(assessorCTDataSelector);
  const ctAssessorHeaderData = useSelector(assessorCTDataHeaderSelector);
  const ctAssessorMeta = useSelector(assessorCTMetaSelector);
  const filterCrewDropdown = useSelector(filterCrewDropdownSelector);

  const [isCreate, setCreate] = useState<boolean>(true);
  const [isEdit, setIsEdit] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [isSubmitLoading, setIsSubmitLoading] = useState<boolean>(false);

  // formik
  const newRecordValidation = useNewRecordValidation();
  const formik: FormikProps<IFormNewRecord> = useFormik<IFormNewRecord>({
    validationSchema: newRecordValidation.formNewRecordSchema,
    initialValues: newRecordValidation.initialNewRecord,
    enableReinitialize: true,
    onSubmit: (values) => {
      submit({ data: values });
    },
  });

  const filterValidation = useAdminFilterValidation();
  const formikFilter: FormikProps<IAdminSummaryFilter> =
    useFormik<IAdminSummaryFilter>({
      validationSchema: filterValidation.adminFilterSchema,
      initialValues: filterValidation.initialAdminFilter,
      enableReinitialize: true,
      onSubmit: (values) => {
        console.log("onSubmit");
      },
    });

  const resetHandling = () => {
    formik.setValues(newRecordValidation.initialNewRecord);
  };

  const submit = async ({ data }: { data: IFormNewRecord }) => {
    setIsSubmitLoading(true);
    let newValue = data as IFormNewRecord;

    // --- Start of new date handling logic ---
    const trainingDateValue = newValue.trainingDate;
    if (!trainingDateValue) {
      setIsSubmitLoading(false);
      return;
    }
    const selectedDate = new Date(trainingDateValue);
    selectedDate.setHours(12, 0, 0, 0);
    const formattedDate = selectedDate.toISOString().split("T")[0];

    try {
      let response: true | undefined | IResponseData<any>;
      response = await submitNewRecord({
        crewId: newValue.crewId,
        courseId: newValue.courseId,
        trainingCenterId: newValue.trainingCenterId,
        trainingDate: formattedDate,
      });

      setIsSubmitLoading(false);
      if (response) {
        modalService.closeModalHandling();
        formik.resetForm();
        await loadData({
          ...fetchParam,
          pageIndex: 1,
          pageSize: 20,
          role: "admin",
        });
        dispatch(
          setFetchParam({
            ...fetchParam,
            uuid: response?.data?.coachingId,
            coachingId: response?.data?.coachingId,
          })
        );
        nav(`${response?.data?.coachingId}`);
        dispatch(setAowDetail(newValue));
      }
    } catch (error) {
      setIsSubmitLoading(false);
      console.log(error);
    }
    resetHandling();
  };

  const allModal = (
    <AssessmentFormModal
      modalService={modalService}
      isCreate={isCreate}
      form={
        <CreateForm
          formik={formik}
          modalService={modalService}
        />
      }
    />
  );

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
        dispatch(
          setDataHeader({
            amountOfExpiredReport: "-",
            totalCrew: "-",
            vesselName: "-",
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

  const loadFilterCrewDropdown = async (crewName?: string) => {
    const dropdown =
      await dropdownService.getCrewNameWithoutSaveRedux(crewName);
    dispatch(setFilterCrewDropdown(dropdown));
    return dropdown;
  };

  const handlePagination = (values: number) => {
    loadData({
      ...fetchParam,
      pageIndex: values,
      pageSize: 20,
      role: "assessor",
    });
  };

  useEffect(() => {
    loadData({
      ...fetchParam,
      pageIndex: 1,
      pageSize: 20,
      role: "assessor",
    });
  }, [fetchParam]);

  useEffect(() => {
    dropdownService.getCourse();
    dropdownService.getTraining();
    dropdownService.getVesselCode();
    dropdownService.getRankCode();
    loadFilterCrewDropdown();
  }, []);

  return {
    allModal,
    modalService,
    nav,
    loading,
    handlePagination,
    resetHandling,
    formikFilter,
    loadData,
    dropdownService,
    ctAssessorHeaderData,
    ctAssessorMeta,
    ctAssessorData,
    filterCrewDropdown,
    loadFilterCrewDropdown,
  };
};

export default useAssessorCT;
