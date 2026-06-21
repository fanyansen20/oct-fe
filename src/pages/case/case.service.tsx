import { FormikProps, useFormik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { filterCrewDropdownSelector } from "pages/admin-coaching-tracker/admin-coaching-tracker.slice";
import { useModal } from "loglines-component";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  createCase,
  exportCaseToExcel,
  getCase,
} from "repository/case.repository";
import {
  ICreateCasePayload,
  IExportCaseParams,
  IFetchParamCase,
} from "repository/interface/case.interface";
import { caseSelector, setCaseList } from "./case.slice";
import { authAccessUserSelector } from "pages/login/login.slice";
import {
  IFilterCaseForm,
  IFormCreateCaseForm,
  useCaseFormik,
} from "form-validation/case.validation";
import { IUseCase } from "./case.interface";
import { useNavigate } from "react-router-dom";
import { toast } from "context/Toast.context";
import useCaseDropdown from "common/dropdown/case/case.dropdown.service";
import { createDebouncedLoader } from "common/common.service";
import useDropdown from "common/dropdown/dropdown.service";
import { EnumUserBuddyRoles } from "pages/manage-user-care-buddy/manage-user-care-buddy.interface";
import { IMonthYear } from "components/month-picker/month-year-picker.component";

export const useCaseService = (): IUseCase => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // selectors
  const filterCrewDropdown = useSelector(filterCrewDropdownSelector);
  const caseSlice = useSelector(caseSelector);
  const { meta, data } = caseSlice;
  const user = useSelector(authAccessUserSelector);

  // use dropdown
  const {
    getVesselCode,
    vesselCode,
    crewsName,
    crewsCode,
    getAllCrewNameDropdown,
  } = useDropdown();

  // use case dropdown
  const {
    crewNameDropdown,
    crewRankDropdown,
    loadDropdownCrewByName,
    loadDropdownCrewRank,
    loadDropdownCategory,
    categoryDropdown,
    loadDropdownCrewByCode,
    crewCodeDropdown,
    buddyNameDropdown,
    loadDropdownBuddyName,
    loadDropdownSubCategory,
    subCategoryDropdown,
  } = useCaseDropdown();

  // use modals
  const newCaseModalService = useModal();

  // states
  const [loading, setLoading] = useState<boolean>(true);
  const [crewCaseDropdownLoading, setCrewCaseDropdownLoading] = useState<{
    name: boolean;
    code: boolean;
  }>({
    name: true,
    code: true,
  });

  // use case formik
  const {
    initialValueCaseFilterSummary,
    validationCaseFilterSummary,
    validationCreateCase,
    initialValueCreateCaseForm,
  } = useCaseFormik();

  // formik filter for summary table
  const filterSummaryFormik: FormikProps<IFilterCaseForm> =
    useFormik<IFilterCaseForm>({
      validationSchema: validationCaseFilterSummary,
      initialValues: initialValueCaseFilterSummary,
      onSubmit: (values) => {},
    });

  // formik for create case
  const createCaseFormik: FormikProps<IFormCreateCaseForm> =
    useFormik<IFormCreateCaseForm>({
      validationSchema: validationCreateCase,
      initialValues: initialValueCreateCaseForm,
      onSubmit: async (values) => {
        await submitCreateCase(values);
        newCaseModalService.closeModalHandling();
      },
    });

  const loadAllCrewNameDebounced = useMemo(
    () => createDebouncedLoader(getAllCrewNameDropdown, 300),
    [],
  );

  const loadVesselDropdownDebounced = useMemo(
    () => createDebouncedLoader(getVesselCode, 300),
    [],
  );

  const toUTCISOString = (monthYear: IMonthYear) =>
    new Date(Date.UTC(monthYear.year, monthYear.month, 1)).toISOString();

  const loadData = useCallback(
    async (values: IFilterCaseForm) => {
      setLoading(true);
      try {
        // mapping filter payload
        const filterPayload: IFetchParamCase = {
          PageNumber: values.PageNumber,
          PageSize: values.PageSize,
          StartDate: values?.MonthRange?.start
            ? toUTCISOString(values.MonthRange.start)
            : "",
          EndDate: values?.MonthRange?.end
            ? toUTCISOString(values.MonthRange.end)
            : "",
          CrewIds: values.CrewIds,
          RankIds: values.RankIds,
          VesselIds: values.VesselIds,
          BuddyCrewIds: values.BuddyCrewIds,
        };

        const response = await getCase(filterPayload);
        if (response?.isSuccess) {
          dispatch(setCaseList(response));
        }
      } finally {
        setLoading(false);
      }
    },
    [dispatch],
  );

  const debouncedLoadData = useMemo(
    () =>
      createDebouncedLoader(async () => {
        // 🔥 force fresh validation
        const errors = await filterSummaryFormik.validateForm();

        // validate filter
        if (errors?.MonthRange) {
          toast.error(
            errors.MonthRange.toString() || "",
            "Improper Filter Selection!",
          );
          return;
        }

        loadData(filterSummaryFormik.values);
      }, 1000),
    [filterSummaryFormik.values, dispatch],
  );

  const loadOptionDropdownAsyncFilter = async (
    filterType: string,
    inputValue?: string,
  ) => {
    switch (filterType) {
      case "crewName": {
        if (user?.role === EnumUserBuddyRoles.CARE_BUDDY)
          return loadDropdownCrewByName({ crewName: inputValue });
        else return loadAllCrewNameDebounced({ crewName: inputValue });
      }
      case "crewRank": {
        return loadDropdownCrewRank({ rankName: inputValue });
      }
      case "vesselName": {
        return loadVesselDropdownDebounced(inputValue);
      }
      case "buddyName": {
        return loadDropdownBuddyName({ buddyName: inputValue });
      }
    }
  };

  // handle pagination
  const handlePagination = (pageNumber: number) => {
    filterSummaryFormik.setFieldValue("PageNumber", pageNumber);
  };

  // submit create case
  const submitCreateCase = async (payload: ICreateCasePayload) => {
    try {
      const response = await createCase(payload);
      if (response?.isSuccess) {
        navigate("/case/details/" + response.data.caseId);
        if (!response.data.isExists) toast.success(response.message ?? "");
        else toast.warning(response.message ?? "");
      }
    } catch (error) {
      console.error(error);
    }
  };

  // load option dropdown crew code
  const loadOptionCrewCode = async () => {
    const crewCode = createCaseFormik.values.crewCode;

    if (!crewCode) return;

    setCrewCaseDropdownLoading((s) => ({ ...s, code: true }));

    loadDropdownCrewByCode({ crewCode: Number(crewCode) }).finally(() => {
      setCrewCaseDropdownLoading((s) => ({ ...s, code: false }));
    });
  };

  // load option dropdown crew code
  const loadOptionCrewName = async () => {
    const crewName = createCaseFormik.values.crewName;

    if (!crewName) return;

    setCrewCaseDropdownLoading((s) => ({ ...s, name: true }));

    loadDropdownCrewByName({ crewName }).finally(() => {
      setCrewCaseDropdownLoading((s) => ({ ...s, name: false }));
    });
  };

  // export case to excel
  const submitExportCaseToExcel = useMemo(
    () =>
      createDebouncedLoader(async () => {
        try {
          const now = new Date();
          const { MonthRange, CrewIds, RankIds, VesselIds, BuddyCrewIds } =
            filterSummaryFormik.values;

          const params: IExportCaseParams = {
            UtcNow: now.toISOString(),
            OffSetMinutes: now.getTimezoneOffset(),
            StartDate: MonthRange?.start
              ? toUTCISOString(MonthRange.start)
              : "",
            EndDate: MonthRange?.end ? toUTCISOString(MonthRange.end) : "",
            CrewIds,
            RankIds,
            VesselIds,
            BuddyCrewIds,
          };

          await exportCaseToExcel(params);
        } catch (error) {
          console.error(error);
        }
      }, 300),
    [filterSummaryFormik.values, dispatch],
  );

  useEffect(() => {
    // submit form filter for handle the error value
    filterSummaryFormik.handleSubmit();

    // First render → immediate
    loadDropdownCrewRank({ isfirstRender: true }, true);

    loadDropdownCategory();

    if (user?.role === EnumUserBuddyRoles.CARE_BUDDY) {
      loadDropdownCrewByName({ isfirstRender: true }, true);
      loadDropdownCrewByCode({}, true);
    } else {
      loadAllCrewNameDebounced({}, true);
      loadVesselDropdownDebounced("", true);
      loadDropdownBuddyName({}, true);
    }
  }, []);

  useEffect(() => {
    debouncedLoadData({});
  }, [filterSummaryFormik.values]);

  // trigger load data dropdown crew
  useEffect(() => {
    loadOptionCrewCode();
  }, [createCaseFormik.values.crewCode]);

  // trigger load data dropdown crew
  useEffect(() => {
    loadOptionCrewName();
  }, [createCaseFormik.values.crewName]);

  // cancel load data when the component unmounts
  useEffect(() => {
    return () => {
      debouncedLoadData.cancel?.();
      loadDropdownCrewRank.cancel?.();
      loadDropdownCrewByName.cancel?.();
      loadDropdownCrewByCode.cancel?.();
      loadAllCrewNameDebounced.cancel?.();
      loadVesselDropdownDebounced.cancel?.();
      submitExportCaseToExcel.cancel?.();
      loadDropdownBuddyName.cancel?.();
    };
  }, [
    loadDropdownCrewRank,
    loadDropdownCrewByName,
    debouncedLoadData,
    loadDropdownCrewByCode,
    loadAllCrewNameDebounced,
    loadVesselDropdownDebounced,
    submitExportCaseToExcel,
    loadDropdownBuddyName,
  ]);

  return {
    createCaseFormik,
    filterCrewDropdown,
    newCaseModalService,
    loadOptionDropdownAsyncFilter,
    loading,
    meta,
    data,
    filterSummaryFormik,
    user,
    crewNameDropdown,
    crewRankDropdown,
    handlePagination,
    categoryDropdown,
    crewCodeDropdown,
    crewCaseDropdownLoadiong: crewCaseDropdownLoading,
    vesselCode,
    crewsName,
    crewsCode,
    submitExportCaseToExcel,
    buddyNameDropdown,
    loadDropdownSubCategory,
    subCategoryDropdown,
  };
};
