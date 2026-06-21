import { useLogin } from "./login.service";
import "./login.style.css";
import { LoginButton } from "./component/login-button.component";
import logo from "assets/img/icons/yansen-full-logo.svg";
import { useLocation, useNavigate } from "react-router-dom";
import { Button, FormInput } from "loglines-component";
import { FormikProvider } from "formik";
import Toast from "components/toast.component";
import { ToastVariant } from "context/Toast.context";

type AuthAdminStatus = "succeeded" | "failed";
const ForgotPassword = (): JSX.Element => {
  const nav = useNavigate();
  const location = useLocation();
  const {
    sessionExpiredResponse,
    isLoading,
    formikForgotPassword,
    setShowToast,
    showToast,
    authStatus,
    authMessage,
    authError,
  } = useLogin();

  const variantToast: Record<AuthAdminStatus, ToastVariant> = {
    succeeded: "success",
    failed: "error",
  };

  const titleToast: Record<AuthAdminStatus, string> = {
    succeeded: "Success",
    failed: "Failed",
  };

  const messageToast: Record<AuthAdminStatus, string> = {
    succeeded: authMessage,
    failed: authError || "Network Error. Please try again.",
  };

  const getBackgroundImage = () =>
    location.pathname.includes("admin")
      ? "background-image"
      : "background-image2";
  const goBackToLogin = () => nav("/login");

  return (
    <div
      className={`${getBackgroundImage()} flex flex-col justify-center items-center sm:p-4 w-full min-h-screen`}
    >
      <div className="sm:mx-4 w-[410px] sm:w-full 2k:w-[500px] 4k:w-[700px]">
        <div className="w-full themes-bg-white p-5 2k:p-8 4k:p-11 rounded-[10px] 2k:rounded-[12px] 4k:rounded-[14px]">
          {/* Logo */}
          <div className="flex items-center justify-center mb-6 2k:mb-10 4k:mb-16 w-full">
            <img src={logo} alt="logo" className="h-auto w-[200px]" />
          </div>
          <FormikProvider value={formikForgotPassword}>
            {/* Form */}
            <div className="flex flex-col gap-4">
              <div className="flex flex-row justify-between">
                <p className="text-base">Forgot Password</p>
              </div>
              <FormInput name="email" label="Email" />
              <LoginButton
                isLoading={isLoading}
                onClick={formikForgotPassword.submitForm}
                label="Reset Password"
              />
              <Button label="Back to login" onClick={goBackToLogin} />
              <Toast
                show={showToast}
                onClose={() => setShowToast(false)}
                title={titleToast[authStatus as AuthAdminStatus]}
                message={messageToast[authStatus as AuthAdminStatus]}
                variant={variantToast[authStatus as AuthAdminStatus]}
              />
              {sessionExpiredResponse && (
                <div
                  className="themes-border-yellow-v4 themes-bg-yellow-v1 themes-text-yellow-v4 rounded px-4 py-2 mb-2
                            text-size-S"
                >
                  {sessionExpiredResponse}
                </div>
              )}
            </div>
          </FormikProvider>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
