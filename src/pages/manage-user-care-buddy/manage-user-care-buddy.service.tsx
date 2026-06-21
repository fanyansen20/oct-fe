import UserForm from "./user-form/user-form.component";
import { ITabItem, useModal } from "loglines-component";
import { FormikProps, useFormik } from "formik";
import AssessmentFormModal2 from "components/assessment-modal-2.component";
import { useNewUserCrewBuddyValidation } from "form-validation/new-user-crew-buddy.validation";
import ResetPasswordForm from "./reset-password/reset-password.component";
import SetStatus from "./set-status-user/set-status-user.component";
import { useEffect, useState } from "react";
import {
  getManageUserBuddy,
  getManageUserBuddyDetail,
  resetPasswordBuddyFunc,
  submitAdminBuddyFunc,
  submitCrewBuddyFunc,
  submitEditAdminBuddyFunc,
  submitEditCrewBuddyFunc,
  suspendUserBuddyFunc,
  unsuspendUserBuddyFunc,
} from "repository/manage-user-care-buddy.repository";
import {
  IManageUserBuddy,
  IManageUserBuddyDetail,
  IManageUserBuddyRes,
  IMetaCustom,
} from "repository/interface/manage-user-care-buddy";
import {
  resetFetchParam,
  setData,
  setDataDetail,
  setDataHeader,
  setFetchParam,
  setIsLoading,
  userBuddyDataDetailSelector,
  userBuddyDataSelector,
  userBuddyHeaderDataSelector,
  userBuddyMetaSelector,
  userBuddyParamSelector,
} from "./manage-user-care-buddy.slice";
import { useDispatch, useSelector } from "react-redux";
import { authRoleSelector } from "pages/login/login.slice";
import {
  IFormUserCrewBuddy,
  useUserCrewBuddyValidation,
} from "form-validation/user-manager-buddy.validation";
import { useNavigate } from "react-router-dom";
import { toast } from "context/Toast.context";
import {
  careBuddyAdminHeader,
  careBuddyHeader,
} from "./manage-user-care-buddy.static";
import { IResponseData } from "common/common.interface";
import { ISetStatus } from "form-validation/user-manager.vallidation";

export const useCareBuddyManageUserService = () => {
  const dispatch = useDispatch();
  const nav = useNavigate();

  // STATE
  const [statusUser, setStatusUser] = useState("");
  const [isLoading, setLoading] = useState<boolean>(false);
  const [header, setHeader] = useState(careBuddyAdminHeader);

  // SELECTOR
  const data = useSelector(userBuddyDataSelector);
  const meta = useSelector(userBuddyMetaSelector);
  const dataDetailUser = useSelector(userBuddyDataDetailSelector);
  const dataHeader = useSelector(userBuddyHeaderDataSelector);
  const params = useSelector(userBuddyParamSelector);
  const userRole = useSelector(authRoleSelector);

  // MODAL
  const createAdminModalService = useModal();
  const createCrewModalService = useModal();
  const editAdminModalService = useModal();
  const editCrewModalService = useModal();
  const resetPasswordModalService = useModal();
  const setStatusUserModalService = useModal();


  // HEADER
  const HeaderStatusData: ITabItem[] = [
    {
      label: "Care Buddy Admin",
      totalData: dataHeader.adminTotalData,
      key: "role",
      value: "admin",
      className: "brand",
    },
    {
      label: "Care Buddy",
      totalData: dataHeader.regularTotalData,
      key: "role",
      value: "crew",
      className: "brand",
    },
  ];

  const newUserCrewBuddyValidation = useNewUserCrewBuddyValidation();
  const formik: FormikProps<any> = useFormik<any>({
    validationSchema: newUserCrewBuddyValidation.formNewUserCrewBuddySchema,
    initialValues: newUserCrewBuddyValidation.initialNewUserCrewBuddy,
    enableReinitialize: true,
    onSubmit: (values) => {
      //submit({ data: values });
    },
  });

  const userCrewBuddyValidation = useUserCrewBuddyValidation();
  const formikUser: FormikProps<any> = useFormik<any>({
    validationSchema: userCrewBuddyValidation.formUserBuddySchema,
    initialValues: userCrewBuddyValidation.initialformUserBuddy,
    enableReinitialize: true,
    onSubmit: (values) => {
      //submit({ data: values });
    },
  });

  const loadData = async (parameters: any) => {
    const { recountingData, ...params } = parameters;
    try {
      setLoading(true);
      const response = (await getManageUserBuddy(
        params,
        true
      )) as IManageUserBuddyRes;
      const newData = response?.data.items as IManageUserBuddy[];
      const newMeta = response?.meta as unknown as IMetaCustom;

      if (!response.isSuccess) {
        setLoading(false);
        dispatch(
          setData({
            data: [],
            meta: {
              currentPage: 0,
              perPage: 0,
              totalItems: 0,
              indexStart: 0,
              indexEnd: 0,
              lastPage: 0,
              totalPages: 0,
            },
          })
        );
        dispatch(setDataHeader({}));
        return;
      } else {
        dispatch(setData({ data: newData, meta: newMeta }));
        dispatch(
          setDataHeader({
            tabStatusData: response.data.tabStatusData ?? "",
            adminTotalData: response.data.adminTotalData ?? 0,
            regularTotalData: response.data.regularTotalData ?? 0,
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

  const loadDataDetail = async (crewId: string) => {
    try {
      setLoading(true);
      const response = await getManageUserBuddyDetail({ crewId: crewId }, true);
      if (!response) {
        setLoading(false);
        dispatch(
          setDataDetail({
            userId: "",
            crewId: "",
            crewCode: 0,
            name: "",
            email: "",
            role: "",
            lastAccess: "",
            isActive: false,
            vesselName: "",
            isCrewActive: false,
            crewName: "",
            crewRank: "",
          })
        );
        return;
      } else {
        dispatch(setDataDetail(response.data as IManageUserBuddyDetail));
      }
      setLoading(false);
    } catch (e) {
      setLoading(false);
      const errorMessage = typeof e !== "string" ? "Something wrong" : e;
      console.error(errorMessage);
    }
  };

  // Function to Submit Form
  const submitAdminBuddySetup = async ({ data }: { data: any }) => {
    formikUser.setSubmitting(true);
    try {
      let response: any;
      response = await submitAdminBuddyFunc(data);
      if (response?.isSuccess) {
        createCrewModalService.closeModalHandling();
        nav("/care-buddy-manage-user");
        toast.success("You have created Primary Admin Account", "Success");
        formikUser.resetForm();
        loadData(params);
      }
      formikUser.setSubmitting(false);
    } catch (error) {
      formikUser.setSubmitting(false);
    }
  };

  const submitCrewBuddySetup = async ({ data }: { data: any }) => {
    formikUser.setSubmitting(true);
    try {
      let response: any;
      response = await submitCrewBuddyFunc(data);
      if (response?.isSuccess) {
        createCrewModalService.closeModalHandling();
        dispatch(setFetchParam({ ...params, isAdminTab: false }));
        setHeader(careBuddyHeader);
        nav("/care-buddy-manage-user");
        toast.success("You have created Crew Admin Account", "Success");
        formikUser.resetForm();
        loadData(params);
      }
      formikUser.setSubmitting(false);
    } catch (error) {
      formikUser.setSubmitting(false);
    }
  };

  const submitEditAdminBuddy = async ({ data }: { data: any }) => {
    formikUser.setSubmitting(true);
    try {
      let response: any;
      response = await submitEditAdminBuddyFunc(data, dataDetailUser.userId);
      if (response?.isSuccess) {
        editAdminModalService.closeModalHandling();
        nav("/care-buddy-manage-user");
        toast.success("You have edit Admin Account", "Success");
        formikUser.resetForm();
        dispatch(setFetchParam({ ...params, isAdminTab: true }));
        setHeader(careBuddyAdminHeader);
        loadData(params);
      }
      formikUser.setSubmitting(false);
    } catch (error) {
      formikUser.setSubmitting(false);
    }
  };

  const submitEditCrewBuddy = async ({ data }: { data: any }) => {
    formikUser.setSubmitting(true);
    try {
      let response: any;
      response = await submitEditCrewBuddyFunc(data, dataDetailUser.userId);
      if (response?.isSuccess) {
        editCrewModalService.closeModalHandling();
        nav("/care-buddy-manage-user");
        toast.success("You have edit crew buddy Account", "Success");
        formikUser.resetForm();
        dispatch(setFetchParam({ ...params, isAdminTab: false }));
        setHeader(careBuddyHeader);
        loadData(params);
      }
      formikUser.setSubmitting(false);
    } catch (error) {
      formikUser.setSubmitting(false);
    }
  };

  const submitResetPasswordBuddy = async (userId: string) => {
    setIsLoading(true);
    try {
      let response: IResponseData<any> | undefined;
      response = await resetPasswordBuddyFunc(dataDetailUser.userId);
      if (response && response?.isSuccess) {
        resetPasswordModalService.closeModalHandling();
        toast.success(response?.message ?? "-", "Success");
      }
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
    }
  };

  const submitStatusUser = async (userId: string) => {
      formikUser.setSubmitting(true);
      try {
        let response: IResponseData<any> | undefined;
        if (dataDetailUser.isActive) {
          response = await suspendUserBuddyFunc(params);
        } else {
          response = await unsuspendUserBuddyFunc(params);
        }
  
        if (response && response?.isSuccess) {
          resetPasswordModalService.closeModalHandling();
          toast.success(response?.message ?? "-", "Success");
          loadData(params);
        }
        formikUser.setSubmitting(false);
      } catch (error) {
        formikUser.setSubmitting(false);
      }
    };

  // MODAL
  const createAdminModal = (
    <AssessmentFormModal2
      modalService={createAdminModalService}
      form={
        <UserForm
          formik={formikUser}
          modalService={createAdminModalService}
          user="admin"
          statusForm="create"
          onSubmit={() => {
            submitAdminBuddySetup({
              data: {
                role: formikUser.values.role,
                name: formikUser.values.crewName,
                email: formikUser.values.email,
              },
            });
            createAdminModalService.closeModalHandling();
          }}
        />
      }
      title="Setup Admin User"
    />
  );

  const createCrewModal = (
    <AssessmentFormModal2
      modalService={createCrewModalService}
      form={
        <UserForm
          formik={formikUser}
          modalService={createCrewModalService}
          user="buddy"
          statusForm="create"
          onSubmit={() => {
            submitCrewBuddySetup({
              data: {
                crewCode: formikUser.values.crewId,
                email: formikUser.values.email,
              },
            });
            createCrewModalService.closeModalHandling();
          }}
        />
      }
      title="Setup Crew User"
    />
  );

  const editAdminModal = (
    <AssessmentFormModal2
      modalService={editAdminModalService}
      form={
        <UserForm
          formik={formikUser}
          modalService={editAdminModalService}
          user="admin"
          statusForm="edit"
          onSubmit={() => {
            submitEditAdminBuddy({
              data: {
                role: formikUser.values.role,
                name: formikUser.values.crewName,
                email: formikUser.values.email,
              },
            });
            editAdminModalService.closeModalHandling();
          }}
        />
      }
      title="Edit Admin User"
    />
  );

  const editUserModal = (
    <AssessmentFormModal2
      modalService={editCrewModalService}
      form={
        <UserForm
          formik={formikUser}
          modalService={editCrewModalService}
          user="buddy"
          statusForm="edit"
          onSubmit={() => {
            submitEditCrewBuddy({
              data: {
                email: formikUser.values.email,
              },
            });
            editCrewModalService.closeModalHandling();
          }}
        />
      }
      title="Edit Care Buddy Details"
    />
  );

  const resetPasswordModal = (
    <AssessmentFormModal2
      modalService={resetPasswordModalService}
      form={
        <ResetPasswordForm
          formik={formik}
          modalService={resetPasswordModalService}
          onSubmit={() => {
            resetPasswordModalService.closeModalHandling();
            submitResetPasswordBuddy(dataDetailUser.userId);
          }}
        />
      }
      title="Reset Password"
    />
  );

  const setStatusUserModal = (
    <AssessmentFormModal2
      modalService={setStatusUserModalService}
      form={
        <SetStatus
          formik={formik}
          modalService={setStatusUserModalService}
          onSubmit={() => {
            submitStatusUser(dataDetailUser.userId);
            setStatusUserModalService.closeModalHandling();
          }}
        />
      }
      title={statusUser}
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
          isAdminTab: userRole === "admin_buddy" ? false : true,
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
    data,
    meta,
    dataHeader,
    dataDetailUser,
    params,
    userRole,
    isLoading,

    createAdminModal,
    createCrewModal,
    createAdminModalService,
    createCrewModalService,
    editUserModal,
    editCrewModalService,
    editAdminModal,
    editAdminModalService,
    resetPasswordModal,
    resetPasswordModalService,
    setStatusUserModal,
    setStatusUserModalService,
    statusUser,
    setStatusUser,
    dispatch,
    loadDataDetail,
    formik,
    formikUser,
    HeaderStatusData,
    loadData,
    header,
    setHeader,
  };
};
