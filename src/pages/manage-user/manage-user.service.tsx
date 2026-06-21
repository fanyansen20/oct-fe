import { FormikProps, useFormik } from "formik";

import { ITabItem, useModal } from "loglines-component";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getManageUser,
  getManageUserDetail,
  resetPasswordDFunc,
  submitAccountAssessorFunc,
  submitAccountFunc,
  submitEditAdminFunc,
  submitEditAssessorFunc,
  suspendUserFunc,
  unsuspendUserFunc,
} from "repository/manage-user.repository";
import {
  IManageUser,
  IManageUserRes,
  IMeta,
} from "repository/interface/manage-user.interface";
import { useDispatch, useSelector } from "react-redux";
import {
  resetFetchParam,
  setData,
  setDataDetail,
  setDataHeader,
  setFetchParam,
  userDataSelector,
  userHeaderDataSelector,
  userMetaSelector,
  userParamSelector,
} from "./manage-user.slice";
import {
  authAccessSelector,
  authAccessUserSelector,
  authRoleSelector,
  setLoginData,
} from "pages/login/login.slice";
import {
  IEditAdminForm,
  IEditAssessorForm,
  IResetPasswordForm,
  ISetStatus,
  ISetupAccountAdminForm,
  ISetupAccountAssessorForm,
  useEditAdminValidation,
  useEditAssessorValidation,
  useResetPasswordValidation,
  useSetStatusValidation,
  useSetupAccountAdminValidation,
  useSetupAccountAssessorValidation,
} from "form-validation/user-manager.vallidation";
import AssessmentFormModal2 from "components/assessment-modal-2.component";
import SetupAdminForm from "./setup-form/setup-admin.component";
import SetupAssessorForm from "./setup-form/setup-assessor.component";
import { useToast } from "context/Toast.context";
import EditAdminForm from "./edit-user-form/edit-admin.component";
import EditAssessorForm from "./edit-user-form/edit-assessor.component";
import ResetPassword from "./content/reset-password.component";
import SetStatus from "./content/set-status.component";
import { IResponseData } from "common/common.interface";
import { IAuth, IUserAuth } from "repository/interface/auth.interface";

const useManageUser = () => {
  // CUSTOM HOOK
  const nav = useNavigate();
  const dispatch = useDispatch();
  const toast = useToast();

  // MODAL SERVICE
  const modalService = useModal();
  const setupAdminModalService = useModal();
  const setupAssessorModalService = useModal();
  const editAdminModalService = useModal();
  const editAssessorModalService = useModal();
  const resetPasswordModalService = useModal();
  const setStatusModalService = useModal();

  // SELECTOR
  const data = useSelector(userDataSelector);
  const meta = useSelector(userMetaSelector);
  const dataHeader = useSelector(userHeaderDataSelector);
  const params = useSelector(userParamSelector);
  const userAuth = useSelector(authRoleSelector);
  const userData = useSelector(authAccessUserSelector);
  const loginData = useSelector(authAccessSelector);

  // STATE
  const [isSubmitLoading, setIsSubmitLoading] = useState<boolean>(false);
  const [isLoading, setLoading] = useState<boolean>();

  // HEADER
  const HeaderStatusDataAdmin: ITabItem[] = [
    {
      label: "Admin",
      totalData: dataHeader.adminTotalData,
      key: "role",
      value: "admin",
      className: "brand",
    },
    {
      label: "Assessor",
      totalData: dataHeader.assessorTotalData,
      key: "role",
      value: "assessor",
      className: "brand",
    },
  ];
  const HeaderStatusDataTraining: ITabItem[] = [
    {
      label: "Assessor",
      totalData: dataHeader.assessorTotalData,
      key: "role",
      value: "assessor",
      className: "brand",
    },
  ];

  const [status, setStatus] = useState(
    userAuth === "training_admin"
      ? HeaderStatusDataTraining[0]
      : HeaderStatusDataAdmin[0]
  );

  // FORMIK
  const initialDashboardFilter: any = {
    date: "20 June 2025",
    training_date: undefined,
    area_of_coaching: [],
  };

  const formik = useFormik<any>({
    initialValues: initialDashboardFilter,
    onSubmit: (values) => {
      console.log(values);
    },
  });

  const formikSetupAdminVal = useSetupAccountAdminValidation();
  const formSetupAdmin: FormikProps<ISetupAccountAdminForm> =
    useFormik<ISetupAccountAdminForm>({
      validationSchema: formikSetupAdminVal.setupAccountAdminSchema,
      initialValues: formikSetupAdminVal.setupAccountAdminInitial,
      enableReinitialize: true,
      onSubmit: (values) => {
        submitAccountSetup({ data: values });
      },
    });

  const formikSetupAssessorVal = useSetupAccountAssessorValidation();
  const formSetupAssessor: FormikProps<ISetupAccountAssessorForm> =
    useFormik<ISetupAccountAssessorForm>({
      validationSchema: formikSetupAssessorVal.setupAccountAssessorSchema,
      initialValues: formikSetupAssessorVal.setupAccountAssesorInitial,
      enableReinitialize: true,
      onSubmit: (values) => {
        submitAccountAssessorSetup({ data: values });
      },
    });

  const formikEditAdminVal = useEditAdminValidation();
  const formEditAdmin: FormikProps<IEditAdminForm> = useFormik<IEditAdminForm>({
    validationSchema: formikEditAdminVal.editAdminSchema,
    initialValues: formikEditAdminVal.editAdminInitial,
    enableReinitialize: true,
    onSubmit: (values) => {
      submitEditAdmin({ data: values });
    },
  });

  const formikEditAssessorVal = useEditAssessorValidation();
  const formEditAssessor: FormikProps<IEditAssessorForm> =
    useFormik<IEditAssessorForm>({
      validationSchema: formikEditAssessorVal.editAssessorSchema,
      initialValues: formikEditAssessorVal.editAssessorInitial,
      enableReinitialize: true,
      onSubmit: (values) => {
        submitEditAssessor({ data: values });
      },
    });

  const formikResetPasswordVal = useResetPasswordValidation();
  const formResetPassword: FormikProps<IResetPasswordForm> =
    useFormik<IResetPasswordForm>({
      validationSchema: formikResetPasswordVal.resetPasswordSchema,
      initialValues: formikResetPasswordVal.resetPasswordInitial,
      enableReinitialize: true,
      onSubmit: (values) => {
        submitResetPassword({ data: values });
      },
    });

  const formikSetStatusVal = useSetStatusValidation();
  const formSetStatus: FormikProps<ISetStatus> = useFormik<ISetStatus>({
    validationSchema: formikSetStatusVal.setStatusSchema,
    initialValues: formikSetStatusVal.setStatusInitial,
    enableReinitialize: true,
    onSubmit: (values) => {
      submitStatusUser({ data: values });
    },
  });

  const resetHandlingSetup = () => {
    formSetupAdmin.setValues(formikSetupAdminVal.setupAccountAdminInitial);
  };

  // Function to Load Data
  const loadData = async (parameters: any) => {
    const { recountingData, ...params } = parameters;
    try {
      setLoading(true);
      const response = (await getManageUser(params, true)) as IManageUserRes;
      const newData = response?.data.items as IManageUser[];
      const newMeta = response?.meta as IMeta;

      if (!response.isSuccess) {
        setLoading(false);
        dispatch(setData({ data: [], meta: {} }));
        dispatch(setDataHeader({}));
        return;
      } else {
        dispatch(setData({ data: newData, meta: newMeta }));
        dispatch(
          setDataHeader({
            tabStatusData: response.data.tabStatusData ?? "",
            adminTotalData: response.data.adminTotalData ?? 0,
            assessorTotalData: response.data.assessorTotalData ?? 0,
          })
        );
      }
      setLoading(false);
    } catch (e) {
      setLoading(false);
      const errorMessage = typeof e !== "string" ? "Something wrong" : e;
      console.error(errorMessage);
    }
  };

  const loadDataDetail = async (parameters: any) => {
    const { recountingData, ...params } = parameters;
    try {
      setLoading(true);
      const response = await getManageUserDetail(params, true);
      if (!response) {
        setLoading(false);
        dispatch(setDataDetail({}));
        return;
      } else {
        dispatch(setDataDetail(response.data));
      }
      setLoading(false);
    } catch (e) {
      setLoading(false);
      const errorMessage = typeof e !== "string" ? "Something wrong" : e;
      console.error(errorMessage);
    }
  };

  const handlePagination = (values: number) => {
    dispatch(setFetchParam({ ...params, pageIndex: values }));
  };

  // Function to Submit Form
  const submitAccountSetup = async ({
    data,
  }: {
    data: ISetupAccountAdminForm;
  }) => {
    formSetupAdmin.setSubmitting(true);
    try {
      let response: any;
      response = await submitAccountFunc(data);
      if (response?.isSuccess) {
        setupAdminModalService.closeModalHandling();
        nav("/manage-user");
        toast.success("You have created Primary Admin Account", "Success");
        formSetupAdmin.resetForm()
        loadData(params);
      }
      formSetupAdmin.setSubmitting(false);
    } catch (error) {
      formSetupAdmin.setSubmitting(false);
    }
  };

  const submitAccountAssessorSetup = async ({
    data,
  }: {
    data: ISetupAccountAssessorForm;
  }) => {
    formSetupAssessor.setSubmitting(true);
    try {
      let response: any;
      response = await submitAccountAssessorFunc(data);
      if (response?.isSuccess) {
        setupAssessorModalService.closeModalHandling();
        toast.success(response.message, "Success!");
        nav("/manage-user");
        toast.success("You have created Assessor Account", "Success");
        formSetupAssessor.resetForm();
        dispatch(setFetchParam({ ...params, isAdminTab: false }));
        loadData(params);
        userAuth === "primary_admin" && setStatus(HeaderStatusDataAdmin[1]);
      }
      formSetupAssessor.setSubmitting(false);
    } catch (error: any) {
      console.log('ERR1', error)
      formSetupAssessor.setSubmitting(false);
    }
  };

  const submitEditAdmin = async ({ data }: { data: IEditAdminForm }) => {
    formEditAdmin.setSubmitting(true);
    try {
      let response: any;
      response = await submitEditAdminFunc(data, params.crewId ?? "");
      if (response?.isSuccess) {
        editAdminModalService.closeModalHandling();
        resetHandlingSetup();
        if (loginData.data?.email === data.email) {
          dispatch(
            setLoginData({
              ...loginData,
              data: { ...loginData.data, name: data.name },
            } as IAuth)
          );
        }

        toast.success(response.message, "Success!");
        loadData(params);
        userAuth === "primary_admin" && setStatus(HeaderStatusDataAdmin[0]);
      }
      formEditAdmin.setSubmitting(false);
    } catch (error) {
      formEditAdmin.setSubmitting(false);
    }
  };

  const submitEditAssessor = async ({ data }: { data: IEditAssessorForm }) => {
    formEditAssessor.setSubmitting(true);
    try {
      let response: any;
      response = await submitEditAssessorFunc(data, params.crewId ?? "");
      if (response?.isSuccess) {
        editAssessorModalService.closeModalHandling();
        toast.success(response.message, "Success!");
        formEditAssessor.setValues(formEditAssessor.initialValues);
        loadData(params);
        userAuth === "primary_admin" && setStatus(HeaderStatusDataAdmin[1]);
      } 
      formEditAssessor.setSubmitting(false);
    } catch (error: any) {
      toast.error(error.message, "Error!");
      formEditAssessor.setSubmitting(false);
    }
  };

  const submitResetPassword = async ({
    data,
  }: {
    data: IResetPasswordForm;
  }) => {
    formResetPassword.setSubmitting(true);
    try {
      let response: IResponseData<any> | undefined;
      response = await resetPasswordDFunc(data, params.crewId ?? "");
      if (response && response?.isSuccess) {
        resetPasswordModalService.closeModalHandling();
        toast.success(response?.message ?? "-", "Success");
      }
      formResetPassword.setSubmitting(false);
    } catch (error) {
      formResetPassword.setSubmitting(false);
    }
  };

  const submitStatusUser = async ({ data }: { data: ISetStatus }) => {
    formSetStatus.setSubmitting(true);
    try {
      let response: IResponseData<any> | undefined;
      if (data.isActive) {
        response = await suspendUserFunc(params);
      } else {
        response = await unsuspendUserFunc(params);
      }

      if (response && response?.isSuccess) {
        resetPasswordModalService.closeModalHandling();
        toast.success(response?.message ?? "-", "Success");
        loadData(params);
      }
      formSetStatus.setSubmitting(false);
    } catch (error) {
      formSetStatus.setSubmitting(false);
    }
  };

  const tabHandling = () => {};

  const setupAdminModal = (
    <AssessmentFormModal2
      modalService={setupAdminModalService}
      title={"Setup Admin"}
      useIconClose={false}
      form={
        <SetupAdminForm
          formik={formSetupAdmin}
          modalService={setupAdminModalService}
        />
      }
    />
  );

  const setupAssessorModal = (
    <AssessmentFormModal2
      modalService={setupAssessorModalService}
      title={"Setup Assessor"}
      useIconClose={false}
      form={
        <SetupAssessorForm
          formik={formSetupAssessor}
          modalService={setupAssessorModalService}
        />
      }
    />
  );

  const editAdminModal = (
    <AssessmentFormModal2
      modalService={editAdminModalService}
      title={"Edit Admin Details"}
      useIconClose={false}
      form={
        <EditAdminForm
          formik={formEditAdmin}
          modalService={editAdminModalService}
        />
      }
    />
  );

  const editAssessorModal = (
    <AssessmentFormModal2
      modalService={editAssessorModalService}
      title={"Edit Assessor Details"}
      useIconClose={false}
      form={
        <EditAssessorForm
          formik={formEditAssessor}
          modalService={editAssessorModalService}
          isLoading={isSubmitLoading}
        />
      }
    />
  );

  const resetPasswordModal = (
    <AssessmentFormModal2
      modalService={resetPasswordModalService}
      title={"Reset Password"}
      form={
        <ResetPassword formik={formResetPassword} isSubmit={isSubmitLoading} />
      }
    />
  );

  const setStatusModal = (
    <AssessmentFormModal2
      modalService={setStatusModalService}
      title={"Set Status"}
      form={
        <SetStatus
          formik={formSetStatus}
          modalService={setStatusModalService}
        />
      }
    />
  );

  useEffect(() => {
    if (params.isAdminTab !== undefined) {
      loadData(params);
    }
  }, [params.search, params.isAdminTab, params.pageIndex]);

  // First Loading a Page
  useEffect(() => {
    if (params.isAdminTab === undefined) {
      dispatch(
        setFetchParam({
          ...params,
          isAdminTab: userAuth === "training_admin" ? false : true,
          search: undefined,
          pageIndex: 1,
          pageSize: 20,
        })
      );
    }
    return () => {
      // cleanup when component unmounts
      dispatch(resetFetchParam());
    };
  }, []);

  return {
    modalService,
    nav,
    isLoading,
    formik,
    data,
    dataHeader,
    dispatch,
    tabHandling,
    HeaderStatusDataAdmin,
    HeaderStatusDataTraining,
    setStatus,
    status,
    userAuth,
    loadData,
    loadDataDetail,
    params,
    meta,
    formSetupAdmin,
    setupAdminModal,
    setupAdminModalService,
    setupAssessorModal,
    setupAssessorModalService,
    editAdminModal,
    editAdminModalService,
    editAssessorModal,
    editAssessorModalService,
    formEditAssessor,
    formEditAdmin,
    resetPasswordModal,
    resetPasswordModalService,
    setStatusModal,
    setStatusModalService,
    formSetStatus,
    formResetPassword,
    formSetupAssessor,
    handlePagination,
    userData,
  };
};

export default useManageUser;
