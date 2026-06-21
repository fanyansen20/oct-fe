import { ISetStatus } from "form-validation/user-manager.vallidation";
import { FormikProps } from "formik";
import { Button, IUseModal } from "loglines-component";
import React from "react";

function UnsuspendUserModal({
  formik,
  modalService,
  onSubmit,
}: {
  formik: FormikProps<ISetStatus>;
  modalService: IUseModal;
  onSubmit: () => void;
}) {
  return (
    <div className="flex flex-col">
      <div className="p-5 gap-[10px] flex-wrap flex flex-col">
        <p>Are you sure you want to unsuspend this user?</p>
        <p>This user will regain access to the portal.</p>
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
          onClick={onSubmit}
          label="Unsuspend"
          className="button-yansen-primary"
          isLoading={formik.isSubmitting}
        />
      </div>
    </div>
  );
}

export default UnsuspendUserModal;
