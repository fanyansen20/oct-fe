import { Button, IUseModal } from "loglines-component";
import { useDispatch, useSelector } from "react-redux";
import { useToast } from "context/Toast.context";

function SubmitWeaknessNotification({
  modalService,
  submit,
}: {
  modalService: IUseModal;
  submit: () => Promise<void>;
}) {
  const toast = useToast();
  const dispatch = useDispatch();
  return (
    <div className="flex flex-col">
      <div className="p-5 gap-[10px] flex-wrap flex flex-col">
        <p>Are you sure to proceed with this action?</p>
        <p>You won't be able to revert this action.</p>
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
            submit();
            modalService.closeModalHandling();
          }}
          label="Proceed"
          className="button-yansen-primary"
        />
      </div>
    </div>
  );
}

export default SubmitWeaknessNotification;
