import {
  AccessorLoginForm,
  accessorLoginSchema,
  ForgotPasswordForm,
  forgotPasswordSchema,
  IFLogin,
  SetupAdminForm,
  setupAdminSchema,
  SetupAssessorForm,
  setupAssessorSchema,
  useLoginValidation,
} from "form-validation/login.validation";
import { useFormik } from "formik";
import { useEffect, useState } from "react";
import { useAppDispatch } from "store";
import {
  authAccessSelector,
  authAccessUserSelector,
  logoutAction,
  removeSession,
  setRememberMe,
} from "./login.slice";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import {
  forgotPassword,
  loginByAccessorPost,
  loginByAdminPost,
  logOut,
  resetPassword,
  setupAccount,
  setupPasswordAdmin,
} from "repository/auth.repository";
import { useSelector } from "react-redux";

export const useLogin = () => {
  const dispatch = useAppDispatch();
  const nav = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const resetPasswordToken = searchParams.get("token") as string;

  // state
  const [isRememberMe, setIsRememberMe] = useState<boolean>(false);
  const [loginResponse, setLoginResponse] = useState<string | undefined>();
  const [sessionExpiredResponse] = useState<string | undefined>();
  const [showToast, setShowToast] = useState(false);
  const {
    data: authData,
    status: authStatus,
    statusCode: authStatusCode,
    message: authMessage,
    error: authError,
  } = useSelector(authAccessSelector);
  const userData = useSelector(authAccessUserSelector);
  const isLoading = authStatus === "loading";

  // formik
  const validation = useLoginValidation();
  const formik = useFormik<IFLogin>({
    validationSchema: validation.schema,
    initialValues: validation.initialLoginValues,
    enableReinitialize: true,
    onSubmit: (values) => {
      setShowToast(false);
      dispatch(loginByAdminPost(values)).then(() => {
        setShowToast(true);
        rememberMeHandling();
      });
    },
  });

  const formikSetupAdmin = useFormik<SetupAdminForm>({
    validationSchema: setupAdminSchema,
    initialValues: {
      newPassword: "",
      confirmPassword: "",
    },
    onSubmit: (values) => {
      setShowToast(false);
      if (location.pathname.includes("reset-password")) {
        dispatch(
          resetPassword({
            ...values,
            token: resetPasswordToken,
          })
        ).then(() => {
          setShowToast(true);
        });
      }

      if (location.pathname.includes("setup-account-admin")) {
        dispatch(setupPasswordAdmin(values)).then(() => {
          setShowToast(true);
        });
      }
    },
  });

  const formikAssessorLogin = useFormik<AccessorLoginForm>({
    validationSchema: accessorLoginSchema,
    initialValues: {
      crewCode: "",
      password: "",
    },
    enableReinitialize: true,
    onSubmit: (values) => {
      setShowToast(false);
      dispatch(
        loginByAccessorPost({
          ...values,
          crewCode: Number(values.crewCode),
        })
      ).then(() => {
        setShowToast(true);
      });
    },
  });

  const formikSetupAssessor = useFormik<SetupAssessorForm>({
    validationSchema: setupAssessorSchema,
    initialValues: {
      crewCode: "",
      email: "",
      newPassword: "",
      confirmPassword: "",
    },
    onSubmit: (values) => {
      setShowToast(false);
      dispatch(
        setupAccount({
          ...values,
          crewCode: Number(values.crewCode),
        })
      ).then(() => {
        setShowToast(true);
      });
    },
  });

  const formikForgotPassword = useFormik<ForgotPasswordForm>({
    validationSchema: forgotPasswordSchema,
    initialValues: {
      email: "",
    },
    onSubmit: (values) => {
      setShowToast(false);
      dispatch(
        logOut({ refreshToken: userData?.refreshToken ?? "", status: null })
      );
      removeSession();
      dispatch(forgotPassword(values.email)).then(() => {
        setShowToast(true);
      });
    },
  });

  const rememberMeHandling = () => {
    const formikValue = formik.values;
    const newValue = {
      email: formikValue.emailOrCrewCode,
      password: formikValue.password,
    };
    if (isRememberMe) {
      dispatch(setRememberMe(newValue));
    } else {
      dispatch(setRememberMe());
    }
  };

  useEffect(() => {
    if (
      location.pathname.includes("setup-password-admin") &&
      !authData?.setupToken
    ) {
      nav("/");
    }
  }, [authData?.setupToken, location.pathname, nav]);

  // Prevent Glitch issue on Loading in Initial Load
  useEffect(() => {
    if (authStatus === "loading") {
      dispatch(logoutAction());
    }
  }, []);

  return {
    formik,
    isLoading,
    authStatus,
    authError,
    loginResponse,
    sessionExpiredResponse,
    isRememberMe,
    showToast,
    setShowToast,
    rememberMeHandling,
    setIsRememberMe,
    formikSetupAdmin,
    formikAssessorLogin,
    formikSetupAssessor,
    authMessage,
    authStatusCode,
    formikForgotPassword,
  };
};
