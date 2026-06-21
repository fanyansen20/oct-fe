import { FormikProps, FormikProvider } from "formik";
import { Button, FormTextarea, IUseModal } from "loglines-component";
import { areaOpt } from "../assessor-detail-assessment.data";
import { IFormAOW } from "form-validation/area-of-weakness.validation";
import FormDropdown from "components/form-dropdown.component";

function AreaOfWeaknessForm({
  formik,
  modalService,
  submit,
  submitAowDetailForm,
  isEdit,
}: {
  formik: FormikProps<IFormAOW>;
  modalService: IUseModal;
  submit?: ({ data }: { data: IFormAOW }) => Promise<void>;
  submitAowDetailForm?: (weaknessId: string) => Promise<void>;
  isEdit?: boolean;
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
            }}
            label={isEdit ? "Discard" : "Back"}
            className={`button-yansen-secondary`}
          />
          <Button
            onClick={() => {
              submit
                ? submit({ data: formik.values })
                : submitAowDetailForm &&
                  submitAowDetailForm(formik.values.weaknessId ?? "");
              modalService.closeModalHandling();
            }}
            label="Add to List"
            className={`button-yansen-primary ${!isEdit && "hidden"}`}
          />
        </div>
      </FormikProvider>
    </div>
  );
}

export default AreaOfWeaknessForm;
