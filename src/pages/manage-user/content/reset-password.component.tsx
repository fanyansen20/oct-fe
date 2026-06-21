import { FormikProps, FormikProvider } from "formik";
import { Button, FormInput } from "loglines-component";
import useManageUser from "pages/manage-user/manage-user.service";
import "./content.style.css";
import { IResetPasswordForm } from "form-validation/user-manager.vallidation";
import { useEffect } from "react";

const ResetPassword = ({
  formik,
  isSubmit,
}: {
  formik: FormikProps<IResetPasswordForm>;
  isSubmit: boolean;
}) => {
  const { nav } = useManageUser();
  return (
    <div className="flex flex-col bg-white h-full justify-between">
      <FormikProvider value={formik}>
        <div className="flex flex-col">
          <div className="p-4 flex flex-wrap border-[#C1C9DA] gap-[10px]">
            <FormInput
              label="Password"
              name="newPassword"
              placeholder="Enter here"
              parentDivClassName="reset-action"
              type="password"
            />
            <FormInput
              label="Confirm Password"
              name="confirmPassword"
              placeholder="Enter here"
              parentDivClassName="reset-action"
              type="password"
            />
          </div>
        </div>
        {/* Button */}
        <div className="p-4 flex justify-between border-t border-[#C1C9DA]">
          <div className="flex flex-row flex-wrap gap-[10px]">
            <Button
              label="Discard"
              onClick={() => {
                nav(-1);
              }}
              className="button-yansen-secondary"
            />
          </div>

          <div className="flex flex-row flex-wrap gap-[10px]">
            <Button
              label="Proceed"
              onClick={() => {
                formik.handleSubmit();
                console.log("error", formik.errors);
              }}
              className="button-yansen-primary"
              isLoading={formik.isSubmitting}
            />
          </div>
        </div>
      </FormikProvider>
    </div>
  );
};

export default ResetPassword;
