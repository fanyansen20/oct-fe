import { FormikProvider, Form, FormikProps } from "formik";
import { Button, FormInput, IUseModal } from "loglines-component";
import { IEditAssessorForm } from "form-validation/user-manager.vallidation";
import "./edit-user-form.style.css";
import { useEffect } from "react";

const EditAssessorForm = ({
  formik,
  modalService,
  isLoading,
}: {
  formik: FormikProps<IEditAssessorForm>;
  modalService: IUseModal;
  isLoading: boolean;
}) => {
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
                  disabled={true}
                />
                <FormInput
                  label="Name"
                  name="name"
                  placeholder="Enter here"
                  parentDivClassName="create-action"
                  disabled={true}
                />
                <FormInput
                  label="Email Address"
                  name="email"
                  placeholder="Enter here"
                  parentDivClassName="create-action"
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
                label="Save"
                className="button-yansen-primary"
                //isDisabled={formik.isSubmitting}
                onClick={() => {
                  formik.handleSubmit();
                  if (formik.errors) {
                    console.log(formik.errors);
                  }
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

export default EditAssessorForm;
