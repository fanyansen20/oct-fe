import { IUseModal, Modal } from "loglines-component";

const AssessmentFormModal2 = ({
  modalService,
  title,
  form,
  reset,
  useIconClose = true,
  className
}: {
  modalService: IUseModal;
  title: string | JSX.Element;
  form: string | JSX.Element;
  reset?: () => void;
  useIconClose?: boolean;
  className?: string;
}) => {
  return (
    <Modal
      isSlideModal={true}
      closeModalHandling={modalService.closeModalHandling}
      isModalOpen={modalService.isModalOpen}
      className={`w-[600px] mobile:min-w-0 !p-0 md:absolute !m-4 ${className}`}
    >
      <div className="border border-[#C1C9DA] rounded">
        <div className="p-5 text-size-S font-bold pb-4 border-b border-[#C1C9DA] text-[#525D73] flex justify-between capitalize">
          {title}
          {useIconClose && (
            <i
              className="ri-close-fill cursor-pointer "
              onClick={() => {
                reset && reset();
                modalService.closeModalHandling();
              }}
            ></i>
          )}
        </div>
        {form}
      </div>
    </Modal>
  );
};
export default AssessmentFormModal2;
