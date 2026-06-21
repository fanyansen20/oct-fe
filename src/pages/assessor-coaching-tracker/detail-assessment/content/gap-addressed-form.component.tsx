import { IFormAOW } from "form-validation/area-of-weakness.validation";
import { FormikProps, FormikProvider } from "formik";
import { Button, FormTextarea, IUseModal } from "loglines-component";

function GapAddressedForm({
  modalService,
  submit,
  formik,
  reset,
}: {
  modalService: IUseModal;
  submit?: (weaknessId: string) => Promise<void>;
  formik: FormikProps<IFormAOW>;
  reset: () => void;
}) {
  const CustomButton = ({
    title,
    icon,
    className,
    onClick,
  }: {
    title: string;
    icon: string;
    className?: string;
    onClick?: () => void;
  }) => {
    return (
      <div
        onClick={onClick}
        className={`flex justify-center content-center flex-wrap h-10 px-2.5 w-1/2 p-1 hover:text-[#2766A5] hover:bg-[#B1D8FF] ${className}`}
      >
        <i className={`${icon} ri-lg pr-2 self-center`}></i>
        {title}
      </div>
    );
  };
  return (
    <div className="flex flex-col">
      <FormikProvider value={formik}>
        <div className="p-5 gap-[10px] flex-wrap flex flex-col">
          <div
            className={`flex-row  border border-[#C1C9DA] rounded inline-flex justify-center items-center`}
          >
            <CustomButton
              title={"Yes"}
              icon="ri-check-line"
              className={`border-r border-[#C1C9DA] ${formik.values.gapAddress === "Yes" ? "text-[#2766A5] bg-[#B1D8FF]" : "text-[#525D73] bg-white"}`}
              onClick={() =>
                formik.setValues({ ...formik.values, gapAddress: "Yes" })
              }
            />
            <CustomButton
              title={"No"}
              icon="ri-close-line"
              className={`${formik.values.gapAddress === "No" ? "text-[#2766A5] bg-[#B1D8FF]" : "text-[#525D73] bg-white"}`}
              onClick={() =>
                formik.setValues({ ...formik.values, gapAddress: "No" })
              }
            />
          </div>
          <FormTextarea
            name="remarks"
            label="Remarks"
            required={
              formik.values.gapAddress === "Pending"
                ? false
                : formik.values.gapAddress === "Yes"
                  ? false
                  : true
            }
            disabled={formik.values.gapAddress === "Pending"}
          />
        </div>
        <div className="p-5 w-full flex justify-between gap-4 border-t border-[#C1C9DA]">
          <Button
            onClick={() => {
              modalService.closeModalHandling();
            }}
            label="Discard"
            className="button-yansen-secondary"
          />
          <Button
            onClick={() => {
              submit && submit(formik.values.weaknessId ?? "");
              modalService.closeModalHandling();
            }}
            label="Save"
            className="button-yansen-primary"
          />
        </div>
      </FormikProvider>
    </div>
  );
}

export default GapAddressedForm;
