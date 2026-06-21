import { FormikProvider, Form, FormikProps } from "formik";
import { Button, FormDropdown, FormInput, IUseModal } from "loglines-component";
import "./setup.style.css";
import { ISetupAccountAssessorForm } from "form-validation/user-manager.vallidation";
import { useEffect } from "react";

const SetupAssessorForm = ({
  formik,
  modalService,
}: {
  formik: FormikProps<ISetupAccountAssessorForm>;
  modalService: IUseModal;
}) => {
  useEffect(() => {
    formik.setValues(formik.initialValues);
  }, [modalService.isModalOpen]);
  return (
    <div className="flex flex-col bg-white h-full justify-between">
      <FormikProvider value={formik}>
        {/* Use Formik's <Form> wrapper */}
        <Form className="flex flex-col h-full justify-between">
          <div className="flex flex-row">
            <div className="w-full">
              <div className="p-4 flex flex-wrap border-[#C1C9DA] gap-[10px]">
                <FormInput
                  label="Crew ID"
                  name="crewCode"
                  placeholder="Enter here"
                  parentDivClassName="create-action"
                  required={true}
                />
                <FormInput
                  label="Email"
                  name="email"
                  placeholder="Enter here"
                  parentDivClassName="create-action"
                  required={true}
                />
                <FormInput
                  label="Password"
                  name="newPassword"
                  placeholder="Enter here"
                  parentDivClassName="create-action1"
                  type="password"
                  required={true}
                />
                <FormInput
                  label="Confirm Password"
                  name="confirmPassword"
                  placeholder="Enter here"
                  parentDivClassName="create-action1"
                  type="password"
                  required={true}
                />
              </div>
            </div>
          </div>

          {/* Footer buttons */}
          <div className="p-4 flex justify-between border-t border-[#C1C9DA]">
            <div className="flex flex-row flex-wrap gap-[10px]">
              <Button
                type="button"
                label="Discard Changes"
                onClick={() => modalService.closeModalHandling()}
                className="button-yansen-secondary"
              />
            </div>

            <div className="flex flex-row flex-wrap gap-[10px]">
              <Button
                type="button"
                label="Create"
                className="button-yansen-primary"
                onClick={() => {
                  formik.handleSubmit();
                }}
                isLoading={formik.isSubmitting}
              />
            </div>
          </div>
        </Form>
      </FormikProvider>
    </div>
  );
};

export default SetupAssessorForm;
