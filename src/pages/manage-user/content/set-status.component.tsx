import { ISetStatus } from "form-validation/user-manager.vallidation";
import { FormikProps } from "formik";
import { Button, IUseModal } from "loglines-component";
import React from "react";

function SetStatus({
  formik,
  modalService,
}: {
  formik: FormikProps<ISetStatus>;
  modalService: IUseModal;
}) {
  return (
    <div className="flex flex-col">
      <div className="p-5 gap-[10px] flex-wrap flex flex-col">
        <p>Are you sure to proceed with this action?</p>
        <p>This user won't be have any access to the portal.</p>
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
            formik.handleSubmit();
            modalService.closeModalHandling();
          }}
          label="Proceed"
          className="button-yansen-primary"
          isLoading={formik.isSubmitting}
        />
      </div>
    </div>
  );
}

export default SetStatus;
