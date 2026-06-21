import { FormikProvider, Form, FormikProps } from "formik";
import { Button, FormDropdown, FormInput, IUseModal } from "loglines-component";
import { IEditAdminForm } from "form-validation/user-manager.vallidation";
import "./edit-user-form.style.css";
import { useSelector } from "react-redux";
import { authAccessUserSelector } from "pages/login/login.slice";

const EditAdminForm = ({
  formik,
  modalService,
}: {
  formik: FormikProps<IEditAdminForm>;
  modalService: IUseModal;
}) => {
  const userData = useSelector(authAccessUserSelector);
  return (
    <div className="flex flex-col bg-white h-full justify-between">
      <FormikProvider value={formik}>
        {/* Use Formik's <Form> wrapper */}
        <Form className="flex flex-col h-full justify-between">
          <div className="flex flex-row">
            <div className="w-full">
              <div className="p-4 flex flex-wrap border-[#C1C9DA] gap-[10px]">
                <FormDropdown
                  label="Role"
                  name={"role"}
                  placeholder="Enter here"
                  options={[
                    { label: "Training Admin", value: "training_admin" },
                    { label: "Primary Admin", value: "primary_admin" },
                  ]}
                  required={true}
                  parentDivClassName="create-action"
                  disabled={
                    userData?.role === "primary_admin" &&
                    userData.name === formik.values.name
                      ? true
                      : false
                  }
                />
                <FormInput
                  label="Name"
                  name="name"
                  placeholder="Enter here"
                  parentDivClassName="create-action"
                  required={true}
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

export default EditAdminForm;
