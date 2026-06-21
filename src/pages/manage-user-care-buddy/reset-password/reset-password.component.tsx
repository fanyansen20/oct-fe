import { FormikProps, FormikProvider } from "formik";
import { Button, FormInput, IUseModal } from "loglines-component";
import { useEffect } from "react";
import "./reset-password.style.css";

const ResetPasswordForm = ({
  formik,
  modalService,
  onSubmit,
}: {
  formik: FormikProps<any>;
  modalService: IUseModal;
  onSubmit: () => void;
}) => {
  return (
    <div className="flex flex-col">
      <FormikProvider value={formik}>
        <div className="flex flex-col p-4">
          <div>Are you sure to proceed with this action?</div>
          <div>
            This user will be required to create a new password afterward.
          </div>
        </div>
        {/* Button */}
        <div className="p-4 flex justify-between border-t border-[#C1C9DA]">
          <Button
            label="Discard"
            onClick={onSubmit}
            className="button-yansen-secondary"
            variant="red-inverse"
          />
          <Button
            label="Save"
            onClick={() => {
              //formik.submitForm();
              modalService.closeModalHandling();
            }}
            className="button-yansen-primary"
            isLoading={formik.isSubmitting}
          />
        </div>
      </FormikProvider>
    </div>
  );
};

export default ResetPasswordForm;
