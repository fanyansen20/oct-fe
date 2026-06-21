import { IUseModal, Modal } from "loglines-component"


const AssessmentFormModal = ({
    modalService,
    isCreate,
    form,
}: {
    modalService: IUseModal
    isCreate: boolean
    form: JSX.Element
}) => {
    return (
        <Modal
            isSlideModal={true}
            closeModalHandling={modalService.closeModalHandling}
            isModalOpen={modalService.isModalOpen}
            className=""
        >
            <div>
                {form}
            </div>
        </Modal>
    )
}

export default AssessmentFormModal
