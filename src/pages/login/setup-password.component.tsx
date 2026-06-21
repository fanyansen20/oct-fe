import { useLogin } from "./login.service";
import "./login.style.css";
import { LoginButton } from "./component/login-button.component";
import logo from "assets/img/icons/yansen-full-logo.svg";
import { useNavigate } from "react-router-dom";
import { Button, FormInput } from "loglines-component";
import { FormikProvider } from "formik";
import Toast from "components/toast.component";
import { ToastVariant } from "context/Toast.context";

type AuthAdminStatus = "succeeded" | "failed";

const SetupPassword = (): JSX.Element => {
  const nav = useNavigate();
  const {
    sessionExpiredResponse,
    isLoading,
    formikSetupAssessor,
    showToast,
    setShowToast,
    authStatus,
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
    succeeded: "You have successfully Setup Account.",
    failed: authError || "Failed to Setup Account. Please try again.",
  };

  return (
    <div className="background-image2 flex flex-col justify-center items-center sm:p-4">
      <div className="sm:mx-4 w-[410px] sm:w-full 2k:w-[500px] 4k:w-[700px]">
        <div className="w-full themes-bg-white p-5 2k:p-8 4k:p-11 rounded-[10px] 2k:rounded-[12px] 4k:rounded-[14px]">
          {/* Logo */}
          <div className="flex items-center justify-self-center mb-6 2k:mb-10 4k:mb-16 w-[200px]">
            <img src={logo} alt="logo" className="h-auto w-full" />
          </div>
          <FormikProvider value={formikSetupAssessor}>
            {/* Form */}
            <div className="flex flex-col gap-4">
              <div className="flex flex-row justify-between">
                <p className="text-base">Setup Account</p>
              </div>
              <FormInput
                name="crewCode"
                label="Crew ID"
                placeholder="Enter here"
                maxLength={7}
              />
              <FormInput name="email" label="Email" placeholder="Enter here" />
              <FormInput
                name="newPassword"
                label="New Password"
                type="password"
                placeholder="Enter here"
                parentDivClassName="pass"
              />
              <FormInput
                name="confirmPassword"
                label="Confirm Password"
                type="password"
                placeholder="Enter here"
                parentDivClassName="pass"
              />
              <LoginButton
                isLoading={isLoading}
                onClick={formikSetupAssessor.submitForm}
                label="Complete Setup"
              />
              <Button
                onClick={() => {
                  nav("/login");
                }}
                label="Back to Login"
                variant="yansen-secondary"
              />
              <Toast
                show={showToast}
                duration={15000}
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

export default SetupPassword;
