import { FormikProps, useFormik } from "formik";
import AssessmentFormModal from "./components/assessment-modal.component";
import CreateForm from "./create-form/create-form.component";
import { IDropdownItem, useModal } from "loglines-component";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  adminCTParamSelector,
  formCreateCrewCodeDropdownSelector,
  formCreateCrewNameDropdownSelector,
  setAowDetail,
  setFormCreateCrewCodeDropdown,
  setFormCreateCrewNameDropdown,
  setData,
  setDataHeader,
  setDetailData,
  setFetchParam,
  filterCrewDropdownSelector,
  setFilterCrewDropdown,
} from "./admin-coaching-tracker.slice";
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
import {
  fetchCourse,
  fetchRank,
  fetchTrainingCenter,
  fetchVessel,
} from "repository/dropdown.repository";

const useAdminCT = () => {
  const dispatch = useDispatch();
  const nav = useNavigate();

  const modalService = useModal();
  const dropdownService = useDropdown();

  // selector
  const fetchParam = useSelector(adminCTParamSelector);
  const crewNameDropdown = useSelector(formCreateCrewNameDropdownSelector);
  const crewCodeDropdown = useSelector(formCreateCrewCodeDropdownSelector);
  const filterCrewDropdown = useSelector(filterCrewDropdownSelector);

  const [isCreate, setCreate] = useState<boolean>(true);
  const [isEdit, setIsEdit] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [isSubmitLoading, setIsSubmitLoading] = useState<boolean>(false);

  const [crewNameDropdownLoading, setCrewNameDropdownLoading] = useState<{
    isCodeLoading: boolean;
    isNameLoading: boolean;
  }>({
    isCodeLoading: true,
    isNameLoading: true,
  });

  // formik
  const newRecordValidation = useNewRecordValidation();
  const formik: FormikProps<IFormNewRecord> = useFormik<IFormNewRecord>({
    validationSchema: newRecordValidation.formNewRecordSchema,
    initialValues: newRecordValidation.initialNewRecord,
    enableReinitialize: true,
    onSubmit: (values) => {
      submitCrewRecord({ data: values });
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

  const submitCrewRecord = async ({ data }: { data: IFormNewRecord }) => {
    formik.setSubmitting(true);
    let newValue = data as IFormNewRecord;

    // --- Start of new date handling logic ---
    const trainingDateValue = newValue.trainingDate;
    if (!trainingDateValue) {
      formik.setSubmitting(false);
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
      if (response?.isSuccess) {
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
        formik.resetForm();
        formik.setSubmitting(false);
      }
    } catch (error) {
      formik.setSubmitting(true);
      console.log("ERROR", error);
    }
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

  const handlePagination = (values: number) => {
    loadData({
      ...fetchParam,
      pageIndex: values,
      pageSize: 20,
      role: "admin",
    });
  };

  const loadFormCreateCrewDropdown = async () => {
    try {
      if (formik.values.crewCode) {
        setCrewNameDropdownLoading((state) => ({
          ...state,
          isNameLoading: true,
        }));

        const response = await dropdownService.getCrewCodeWithoutSaveRedux(
          formik.values.crewCode.toString()
        );
        dispatch(setFormCreateCrewCodeDropdown(response));
      }

      if (formik.values.crewName) {
        setCrewNameDropdownLoading((state) => ({
          ...state,
          isCodeLoading: true,
        }));

        const response = await dropdownService.getCrewNameWithoutSaveRedux(
          formik.values.crewName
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

  const loadFilterCrewDropdown = async (crewName?: string) => {
    const dropdown =
      await dropdownService.getCrewNameWithoutSaveRedux(crewName);
    dispatch(setFilterCrewDropdown(dropdown));
    return dropdown;
  };

  const loadOptionDropdownAsyncFilter = async (
    filterType: string,
    inputValue?: string
  ) => {
    switch (filterType) {
      case "crewName": {
        // Debounce: wait 300ms before fetching
        await new Promise((resolve) => setTimeout(resolve, 300));
        let options =
          await dropdownService.getCrewNameWithoutSaveRedux(inputValue);
        return options;
      }
      case "crewRank": {
        const response = await fetchRank(inputValue);
        if (!response?.isSuccess) return [];
        const dropdown: IDropdownItem<any>[] = response.data.map((d: any) => {
          return {
            label: d.label,
            value: d.value,
          };
        });
        return dropdown;
      }
      case "courseName": {
        const response = await fetchCourse(inputValue);
        if (!response?.isSuccess) return [];
        const dropdown: IDropdownItem<any>[] = response.data.map((d: any) => {
          return {
            label: d.label,
            value: d.value,
            additionalData: { courseCode: d.additionalData.courseCode },
          };
        });
        return dropdown;
      }
      case "trainingCenter": {
        const response = await fetchTrainingCenter(inputValue);
        if (!response?.isSuccess) return [];
        const dropdown: IDropdownItem<any>[] = response.data.map((d: any) => {
          return {
            label: d.label,
            value: d.value,
            additionalData: d.additionalData,
          };
        });
        return dropdown;
      }
      case "vesselName": {
        const response = await fetchVessel(inputValue);
        if (!response?.isSuccess) return [];
        const dropdown: IDropdownItem<any>[] = response.data.map((d: any) => {
          return {
            label: d.label,
            value: d.value,
          };
        });
        return dropdown;
      }
    }
  };

  useEffect(() => {
    loadData({
      ...fetchParam,
      pageIndex: 1,
      pageSize: 20,
    });
  }, [fetchParam]);

  useEffect(() => {
    // load dropdown filter
    dropdownService.getCourse();
    dropdownService.getTraining();
    dropdownService.getVesselCode();
    dropdownService.getRankCode();
    loadFilterCrewDropdown();
  }, []);

  useEffect(() => {
    // handle load crew name dropdown
    if (formik.values.crewCode || formik.values.crewName) {
      const handler = setTimeout(() => {
        loadFormCreateCrewDropdown();
      }, 500);

      return () => {
        clearTimeout(handler);
      };
    }
  }, [formik.values.crewCode, formik.values.crewName]);

  const allModal = (
    <AssessmentFormModal
      modalService={modalService}
      isCreate={isCreate}
      form={
        <CreateForm
          formik={formik}
          modalService={modalService}
          crewNameDropdown={crewNameDropdown}
          crewCodeDropdown={crewCodeDropdown}
          dropdownLoading={crewNameDropdownLoading}
        />
      }
    />
  );

  return {
    allModal,
    modalService,
    nav,
    loading,
    handlePagination,
    resetHandling,
    formikFilter,
    loadData,
    crewNameDropdown,
    filterCrewDropdown,
    loadFilterCrewDropdown,
    loadOptionDropdownAsyncFilter,
  };
};

export default useAdminCT;
