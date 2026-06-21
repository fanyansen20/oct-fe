import { useLogin } from "./login.service";
import "./login.style.css";
import { LoginButton } from "./component/login-button.component";
import logo from "assets/img/icons/yansen-full-logo.svg";
import { useNavigate } from "react-router-dom";
import { Button, FormInput } from "loglines-component";
// ⬅️ FIX 1: Import the Form component from formik
import { FormikProvider, Form } from "formik";
import Toast from "components/toast.component";
import { ToastVariant } from "context/Toast.context";

type AuthAdminStatus = "succeeded" | "failed";
const LoginTrainingAdmin = (): JSX.Element => {
  const nav = useNavigate();

  const {
    sessionExpiredResponse,
    isLoading,
    formik,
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
    succeeded: "",
    failed: "Failed",
  };

  const messageToast: Record<AuthAdminStatus, string> = {
    succeeded: "",
    failed: authError || "Failed to log in. Please try again.",
  };

  return (
    <div className="background-image flex flex-col justify-center items-center sm:p-4 w-full min-h-screen">
      <div className="sm:mx-4 w-[410px] sm:w-full 2k:w-[500px] 4k:w-[700px]">
        <div className="w-full themes-bg-white p-5 2k:p-8 4k:p-11 rounded-[10px] 2k:rounded-[12px] 4k:rounded-[14px]">
          {/* Logo */}
          <div className="flex items-center justify-center mb-6 2k:mb-10 4k:mb-16 w-full">
            <img src={logo} alt="logo" className="h-auto w-[200px]" />
          </div>
          <FormikProvider value={formik}>
            {/* ⬅️ FIX 2: Replaced the <div> with the Formik <Form> component */}
            <Form className="flex flex-col gap-4">
              <div className="flex flex-row justify-between">
                <p className="text-base">Login</p>
              </div>
              <FormInput
                name="emailOrCrewCode"
                label="Username"
                placeholder="Enter email / ID here"
              />
              <FormInput
                name="password"
                label="Password"
                type="password"
                parentDivClassName="pass"
                placeholder="Enter here"
              />
              <p
                onClick={() => {
                  nav("/forgot-password");
                }}
                className="self-end text-[#013d79] text-xs font-light underline cursor-pointer font-helvetica"
              >
                Forgot Password
              </p>
              <LoginButton
                isLoading={isLoading}
                loadingLabel={"Please Wait"}
                onClick={formik.submitForm}
              />
              <Button
                label="Setup Account"
                onClick={() => {
                  nav("/setup-account");
                }}
              />
              <Toast
                show={showToast && authStatus === "failed"}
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
            </Form>{" "}
            {/* ⬅️ Closing the Form tag */}
          </FormikProvider>
        </div>
      </div>
    </div>
  );
};

export default LoginTrainingAdmin;
