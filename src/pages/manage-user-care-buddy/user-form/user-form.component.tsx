import { FormikProps, FormikProvider } from "formik";
import { Button, FormDropdown, FormInput, IUseModal } from "loglines-component";
import { useEffect } from "react";
import "./user-form.style.css";

const UserForm = ({
  formik,
  modalService,
  user,
  statusForm,
  onSubmit,
}: {
  formik: FormikProps<any>;
  modalService: IUseModal;
  user: "admin" | "buddy";
  statusForm: "create" | "edit";
  onSubmit: () => void;
}) => {
  return (
    <div className="flex flex-col">
      <FormikProvider value={formik}>
        <div className="flex flex-col p-4">
          {user === "buddy" ? (
            <FormInput
              label="Crew ID"
              name="crewId"
              placeholder="Enter here"
              parentDivClassName="w-full"
              required={true}
            />
          ) : (
            <FormDropdown
              label="Role"
              name="role"
              placeholder="Enter here"
              parentDivClassName="w-full"
              options={[
                { label: "Primary Buddy", value: "primary_admin_buddy" },
                { label: "Buddy Admin", value: "admin_buddy" },
              ]}
            />
          )}

          <FormInput
            label="Crew Name"
            name="crewName"
            placeholder="Enter here"
            parentDivClassName="w-full"
            required={true}
          />
          <FormInput
            label="Email Address"
            name="email"
            placeholder="Enter here"
            parentDivClassName="w-full"
            required={true}
          />
        </div>
        {/* Button */}
        <div className="p-4 flex justify-between border-t border-[#C1C9DA]">
          <Button
            label="Discard"
            onClick={() => {
              modalService.closeModalHandling();
              formik.resetForm();
            }}
            className="button-yansen-secondary"
          />
          <Button
            label="Save"
            onClick={onSubmit}
            className="button-yansen-primary"
            isLoading={formik.isSubmitting}
          />
        </div>
      </FormikProvider>
    </div>
  );
};

export default UserForm;
