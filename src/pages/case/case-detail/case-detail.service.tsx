import { FormikProps, useFormik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { filterCrewDropdownSelector } from "pages/admin-coaching-tracker/admin-coaching-tracker.slice";
import { useModal } from "loglines-component";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  addRemarks,
  deleteCase,
  deleteRemarks,
  editCaseCrewDetails,
  getCaseDetails,
  resolveCase,
  saveAsDraftCase,
  submitCaseRemarks,
  updateCaseDetails,
  updateRemarks,
} from "repository/case.repository";
import { caseDetailsSelector, setCaseDetailsData } from "../case.slice";
import {
  ICaseCrewDetailsForm,
  ICaseDetailsForm,
  ICaseRemarksForm,
  useCaseDetailsFormik,
} from "form-validation/case-details.validation";
import {
  EnumCaseActions,
  EnumRemarksSendStatus,
  IUseCaseDetails,
  IRemarkUI,
} from "./case-details.interface";
import { createDebouncedLoader, formatDateTime } from "common/common.service";
import useCaseDropdown from "common/dropdown/case/case.dropdown.service";
import {
  ICaseConcern,
  IUpdateCaseDetailsPayload,
} from "repository/interface/case.interface";
import { useToast } from "context/Toast.context";
import { EnumCaseStatus } from "../case.interface";
import { authAccessUserSelector } from "pages/login/login.slice";
import { IResponseData } from "common/common.interface";

export const useCaseDetailService = (): IUseCaseDetails => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();

  const bottomRef = useRef<HTMLDivElement | null>(null);

  // use case dropdown
  const {
    crewNameDropdown,
    loadDropdownCrewByName,
    categoryDropdown,
    loadDropdownCrewByCode,
    crewCodeDropdown,
    loadDropdownSubCategory,
    subCategoryDropdown,
  } = useCaseDropdown();

  // selectors
  const user = useSelector(authAccessUserSelector);
  const filterCrewDropdown = useSelector(filterCrewDropdownSelector);
  const caseDetailsSlice = useSelector(caseDetailsSelector);
  const { data } = caseDetailsSlice;

  // use modals
  const caseDetailsModalService = useModal();
  const crewDetailsModalService = useModal();
  const notificationModalService = useModal();

  // states
  const [isResolved, setIsResolved] = useState(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [crewCaseDropdownLoading, setCrewCaseDropdownLoading] = useState<{
    name: boolean;
    code: boolean;
  }>({
    name: true,
    code: true,
  });
  const [caseAction, setCaseAction] = useState<EnumCaseActions>();
  const [remarksState, setRemarksState] = useState<IRemarkUI[]>([]);

  // use case formik
  const {
    initialValueCaseCrewForm,
    validationCaseCrewForm,
    initialValueCaseForm,
    validationCaseForm,
    validationCaseRemarksForm,
    initialValueCaseRemarksForm,
  } = useCaseDetailsFormik();

  //  case crew formik
  const caseCrewDetailsFormik: FormikProps<ICaseCrewDetailsForm> =
    useFormik<ICaseCrewDetailsForm>({
      validationSchema: validationCaseCrewForm,
      initialValues: initialValueCaseCrewForm,
      enableReinitialize: true,
      onSubmit: async (values) => {
        try {
          crewDetailsModalService.closeModalHandling();
          setLoading(true);
          const response = await editCaseCrewDetails(id ?? "", values.crewId);

          if (response?.isSuccess) {
            toast.success(response?.message ?? "");
            // load details data
            await LoadData();
          }

          setLoading(false);
        } catch (e) {
          setLoading(false);
          const errorMessage = typeof e !== "string" ? "Something wrong" : e;
          console.error(errorMessage);
        }
      },
    });

  // case formik
  const caseDetailsFormik: FormikProps<ICaseDetailsForm> =
    useFormik<ICaseDetailsForm>({
      validationSchema: validationCaseForm,
      initialValues: initialValueCaseForm,
      enableReinitialize: true,
      onSubmit: async (values) => {
        // map payload
        const payload: IUpdateCaseDetailsPayload = {
          subject: values.subject,
          categoryId: values.categoryId,
          isPrivate: values.isPrivate,
          subCategoryId: values.subCategoryId,
        };

        try {
          caseDetailsModalService.closeModalHandling();
          setLoading(true);
          const response = await updateCaseDetails(id ?? "", payload);

          if (response?.isSuccess) {
            toast.success(response?.message ?? "");

            // load details data
            await LoadData();
          }
          setLoading(false);
        } catch (e) {
          setLoading(false);
          const errorMessage = typeof e !== "string" ? "Something wrong" : e;
          console.error(errorMessage);
        }
      },
    });

  // remarks formik
  const remarksFormik: FormikProps<ICaseRemarksForm> =
    useFormik<ICaseRemarksForm>({
      validationSchema: validationCaseRemarksForm,
      initialValues: initialValueCaseRemarksForm,
      enableReinitialize: true,
      onSubmit: async (values, { resetForm }) => {
        try {
          await handleRemarksAction(values);
          resetForm();
        } catch {
          toast.error("Something went wrong");
        } finally {
          setCaseAction(undefined);
        }
      },
    });

  const loadCrewNameDebounced = useMemo(
    () => createDebouncedLoader(loadDropdownCrewByName, 300),
    [],
  );

  const loadCrewCodeDebounced = useMemo(
    () => createDebouncedLoader(loadDropdownCrewByCode, 300),
    [],
  );

  // load details data
  const LoadData = useCallback(async () => {
    try {
      setLoading(true);
      // load data when id is exist
      const response = id ? await getCaseDetails(id) : undefined;
      if (response && response?.isSuccess) {
        dispatch(setCaseDetailsData(response.data));

        // set remarks if case status is draft
        if (response.data.case.stageStatus === EnumCaseStatus.DRAFT) {
          remarksFormik.setFieldValue(
            "remarks",
            response?.data?.concerns[0]?.remarks ?? "",
            false,
          );
        }

        setRemarksState(
          response?.data?.concerns?.map((item) => ({
            concernId: item.concernId,
            senderName: item.senderName,
            remarks: item.remarks,
            sentAt: item.updatedAt ?? item.sentAt,
            senderType: item.senderType,
            status: EnumRemarksSendStatus.SENT,
            isLocalValue: false,
          })),
        );
      }
    } catch (e) {
      const errorMessage = typeof e !== "string" ? "Something wrong" : e;
      console.error(errorMessage);
    } finally {
      setLoading(false);
    }
  }, [id, dispatch]);

  // load option dropdown crew code
  const loadOptionCrewCode = async () => {
    const crewCode = caseCrewDetailsFormik.values.crewCode;

    if (!crewCode) return;

    setCrewCaseDropdownLoading((s) => ({ ...s, code: true }));

    loadCrewCodeDebounced({ crewCode: Number(crewCode) }).finally(() => {
      setCrewCaseDropdownLoading((s) => ({ ...s, code: false }));
    });
  };

  // load option dropdown crew code
  const loadOptionCrewName = async () => {
    const crewName = caseCrewDetailsFormik.values.crewName;

    if (!crewName) return;

    setCrewCaseDropdownLoading((s) => ({ ...s, name: true }));

    loadCrewNameDebounced({ crewName }).finally(() => {
      setCrewCaseDropdownLoading((s) => ({ ...s, name: false }));
    });
  };

  const submitDeleteCase = async () => {
    try {
      if (id) {
        const response = await deleteCase(id);
        if (response?.isSuccess) {
          toast.success(response?.message ?? "");
          navigate("/case");
        }
      }
    } catch (error) {
      console.error(error);
    }
  };

  const submitDeleteRemarks = async (remarksId: string) => {
    try {
      if (id && remarksId) {
        const response = await deleteRemarks(id, remarksId);
        if (response?.isSuccess) {
          const removeData = remarksState.filter(
            (r) => r.concernId !== remarksId,
          );
          setRemarksState(removeData);
          toast.success(response?.message ?? "");
        }
      }
    } catch (error) {
      console.error(error);
    }
  };

  const submitResolveCase = async () => {
    try {
      if (id) {
        // validate remark
        if (remarksState.length <= 2)
          return toast.error("Please add a remark before resolving the case.");

        setLoading(true);
        const response = await resolveCase(id);
        if (response?.isSuccess) {
          toast.success(response?.message ?? "");
          await LoadData();
        }
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const onClickEditCrewDetails = () => {
    // set value crew formik
    caseCrewDetailsFormik.setValues({
      crewCode: data.crew.crewCode.toString(),
      crewId: data.crew.crewId,
      crewName: data.crew.crewName,
      crewRank: data.crew.crewRank,
    });

    // open modal
    crewDetailsModalService.openModalHandling();
  };

  const onClickEditCaseDetails = () => {
    // set value case formik
    caseDetailsFormik.setValues({
      categoryId: data.case.categoryId,
      subject: data.case.subject,
      isPrivate:
        data.case.caseVisibility.toLowerCase() === "private" ? true : false,
      date: formatDateTime(data.case.caseCreatedDate),
      subCategoryId: data.case.subCategoryId,
    });

    // open modal
    caseDetailsModalService.openModalHandling();
  };

  const updateRemarkLocal = (
    remarkId: string,
    updater: (prev: IRemarkUI) => IRemarkUI,
  ) => {
    const remarks = remarksState.map((item) =>
      item.concernId === remarkId ? updater(item) : item,
    );

    setRemarksState(remarks);
  };

  const remarkRequest = async (
    tempRemark: IRemarkUI,
    apiCall: () => Promise<IResponseData<ICaseConcern> | undefined>,
  ) => {
    try {
      const response = await apiCall();

      if (!response?.isSuccess) throw new Error();

      return {
        ...tempRemark,
        concernId: response.data.concernId,
        sentAt: response.data.sentAt ?? response.data.updatedAt,
        status: EnumRemarksSendStatus.SENT,
        isLocalValue: false,
      };
    } catch {
      return {
        ...tempRemark,
        status: EnumRemarksSendStatus.FAILED,
      };
    }
  };

  const submitAddRemark = async (remarks: string) => {
    if (!id) return;

    const tempId = `temp-${Date.now()}`;

    const tempRemark: IRemarkUI = {
      concernId: tempId,
      remarks,
      senderName: user?.name ?? "",
      senderType: "care buddy",
      sentAt: new Date().toISOString(),
      status: EnumRemarksSendStatus.SENDING,
      isLocalValue: true,
    };

    const updated = await remarkRequest(tempRemark, () =>
      addRemarks(id, remarks),
    );

    setRemarksState((prev) => [...prev, updated]);
  };

  const reSendRemarks = async (remarkId: string, newText?: string) => {
    if (!id) return;

    const existing = remarksState.find((r) => r.concernId === remarkId);
    if (!existing) return;

    const sendingRemark = {
      ...existing,
      remarks: newText ?? existing.remarks,
      sentAt: new Date().toISOString(),
      status: EnumRemarksSendStatus.SENDING,
    };

    updateRemarkLocal(remarkId, () => sendingRemark);

    const updated = await remarkRequest(sendingRemark, () => {
      if (existing.isLocalValue) return addRemarks(id, sendingRemark.remarks);
      else
        return updateRemarks(
          id,
          sendingRemark.remarks,
          sendingRemark.concernId,
        );
    });

    updateRemarkLocal(remarkId, () => updated);
  };

  const submitUpdateRemarks = async (remarks: string, remarksId: string) => {
    if (!id) return;

    const existing = remarksState.find((r) => r.concernId === remarksId);
    if (!existing) return;

    const sendingRemark = {
      ...existing,
      remarks,
      sentAt: new Date().toISOString(),
      status: EnumRemarksSendStatus.SENDING,
    };

    updateRemarkLocal(remarksId, () => sendingRemark);

    const updated = await remarkRequest(sendingRemark, () =>
      updateRemarks(id, remarks, remarksId),
    );

    updateRemarkLocal(remarksId, () => updated);
  };

  const handleRemarksAction = async (values: ICaseRemarksForm) => {
    switch (caseAction) {
      case EnumCaseActions.ADD_REMARKS:
        return submitAddRemark(values.remarks);

      case EnumCaseActions.RESEND_REMARKS:
        return reSendRemarks(values.remarksId!, values.remarks);

      case EnumCaseActions.UPDATE_REMARKS:
        return submitUpdateRemarks(values.remarks, values.remarksId!);

      case EnumCaseActions.SUBMIT_CASE:
        if (!id) return;
        setLoading(true);
        const response = await submitCaseRemarks(id, values.remarks);
        if (response?.isSuccess) {
          toast.success(
            `Case ID ${data.case.caseCode} submitted successfully.`,
          );
          await LoadData();
        }

        setLoading(false);
        break;
    }
  };

  const submitSaveAsDraftRemark = useMemo(
    () =>
      createDebouncedLoader<void, void>(async () => {
        try {
          setLoading(true);
          if (!id) return;
          const response = await saveAsDraftCase(
            id,
            remarksFormik.values.remarks,
          );
          if (response?.isSuccess) {
            toast.success(
              `Case ID ${data.case.caseCode} saved as draft successfully.`,
            );
          }
        } catch (error) {
          console.error(error);
        } finally {
          setLoading(false);
        }
      }, 300),
    [remarksFormik],
  );

  const submitRemarksFormDebounced = useMemo(
    () =>
      createDebouncedLoader(async () => {
        remarksFormik.submitForm();
      }, 300),
    [remarksFormik],
  );

  useEffect(() => {
    LoadData();
  }, [id]);

  // trigger load data dropdown crew
  useEffect(() => {
    loadOptionCrewCode();
  }, [caseCrewDetailsFormik.values.crewCode]);

  // trigger load data dropdown crew
  useEffect(() => {
    loadOptionCrewName();
  }, [caseCrewDetailsFormik.values.crewName]);

  // trigger scroll remarks to bottom
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "auto" });
  }, [remarksState]);

  // cancel load data when the component unmounts
  useEffect(() => {
    return () => {
      submitRemarksFormDebounced.cancel?.();
      loadCrewCodeDebounced.cancel?.();
      loadCrewNameDebounced.cancel?.();
      submitSaveAsDraftRemark.cancel?.();
    };
  }, [
    submitRemarksFormDebounced,
    loadCrewNameDebounced,
    loadCrewNameDebounced,
    submitSaveAsDraftRemark,
  ]);

  return {
    filterCrewDropdown,
    caseDetailsModalService,
    crewDetailsModalService,
    isResolved,
    setIsResolved,
    data,
    loading,
    caseCrewDetailsFormik,
    crewCodeDropdown,
    crewNameDropdown,
    crewCaseDropdownLoading,
    caseDetailsFormik,
    categoryDropdown,
    remarksFormik,
    setCaseAction,
    caseAction,
    onClickEditCaseDetails,
    onClickEditCrewDetails,
    notificationModalService,
    bottomRef,
    reSendRemarks,
    submitRemarksFormDebounced,
    user,
    submitDeleteRemarks,
    submitDeleteCase,
    submitResolveCase,
    remarksState,
    submitSaveAsDraftRemark,
    loadDropdownSubCategory,
    subCategoryDropdown,
  };
};
