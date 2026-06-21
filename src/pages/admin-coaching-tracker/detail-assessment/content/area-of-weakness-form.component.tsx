import { FormikProps, FormikProvider } from "formik";
import { Button, FormTextarea, IUseModal } from "loglines-component";
import { areaOpt } from "../detail-assessment.data";
import FormDropdown from "components/form-dropdown.component";
import { IFormCoachingWeaknessDetails } from "form-validation/coaching-detail.validation";
import { Dispatch, SetStateAction, useEffect } from "react";

function AreaOfWeaknessForm({
  formik,
  modalService,
  isEdit,
  setFormTypeAreaWeakness,
  formType,
}: {
  formik: FormikProps<IFormCoachingWeaknessDetails>;
  modalService: IUseModal;
  isEdit?: boolean;
  setFormTypeAreaWeakness: Dispatch<
    SetStateAction<"delete" | "create" | "update" | "view">
  >;
  formType: "delete" | "create" | "update" | "view";
}) {
  return (
    <div className="flex flex-col">
      <FormikProvider value={formik}>
        <div className="p-5 gap-[10px] flex-wrap flex flex-col">
          <FormDropdown
            label="Area"
            name={"type"}
            placeholder="Enter here"
            options={areaOpt}
            disabled={!isEdit}
          />
          <FormTextarea
            label="Area of Weakness"
            name={"areaOfWeakness"}
            placeholder="Enter here"
            className="custom"
            disabled={!isEdit}
          />
        </div>
        <div
          className={`p-5 w-full flex justify-between gap-4 border-t border-[#C1C9DA]`}
        >
          <Button
            onClick={() => {
              modalService.closeModalHandling();
              formik.resetForm();
            }}
            label={isEdit ? "Discard" : "Back"}
            className={`button-yansen-secondary`}
          />
          <Button
            onClick={() => {
              setFormTypeAreaWeakness(formType);
              formik.submitForm();
            }}
            label={formType === "update" ? "Save" : "Add to List"}
            className={`button-yansen-primary ${!isEdit && "hidden"}`}
            isLoading={formik.isSubmitting}
          />
        </div>
      </FormikProvider>
    </div>
  );
}

export default AreaOfWeaknessForm;
