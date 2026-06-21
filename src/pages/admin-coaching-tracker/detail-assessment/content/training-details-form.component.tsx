import FormDropdown from "components/form-dropdown.component";
import { useToast } from "context/Toast.context";
import { IFormCoachingTrainingDetails } from "form-validation/coaching-detail.validation";
import { FormikProps, FormikProvider } from "formik";
import {
  Button,
  FormDatePicker,
  IDropdownItem,
  IUseModal,
} from "loglines-component";
import { useEffect } from "react";
import { IAdminCTDetail } from "repository/interface/adminCT.interface";

function TrainingDetailsForm({
  formik,
  data,
  modalService,
  trainingOpt,
  courseOpt,
}: {
  formik: FormikProps<IFormCoachingTrainingDetails>;
  data: IAdminCTDetail;
  modalService: IUseModal;
  trainingOpt: IDropdownItem<any>[];
  courseOpt: IDropdownItem<any>[];
}) {
  useEffect(() => {
    formik.setValues({
      courseId: data.courseId ?? "",
      trainingCenterId: data.trainingCenterId ?? "",
      trainingDate: data.trainingDate ?? "",
    });
  }, [modalService.isModalOpen]);

  return (
    <div className="flex flex-col">
      <FormikProvider value={formik}>
        <div className="p-5 gap-[10px] flex-wrap flex flex-col">
          <FormDropdown
            label="Course Name"
            name="courseId"
            placeholder="Enter here"
            parentDivClassName="w-full"
            options={courseOpt}
          />
          <FormDropdown
            label="Training Center"
            name="trainingCenterId"
            placeholder="Enter here"
            parentDivClassName="w-full"
            options={trainingOpt}
          />
          <FormDatePicker
            label="Training Date"
            name={"trainingDate"}
            placeholder="Enter here"
            parentDivClassName="!mb-0 datepicker-custom"
            isRange={false}
            maxDate={new Date()}
          />
        </div>
        <div className="p-5 w-full flex justify-between gap-4 border-t border-[#C1C9DA]">
          <Button
            onClick={() => {
              // formik.setValues(data)
              formik.setValues({
                courseId: data.courseId ?? "",
                trainingCenterId: data.trainingCenterId ?? "",
                trainingDate: data.trainingDate ?? "",
              });
              modalService.closeModalHandling();
            }}
            label="Discard"
            className="button-yansen-secondary"
          />
          <Button
            onClick={() => {
              formik.submitForm();
            }}
            label="Save"
            className="button-yansen-primary"
            isLoading={formik.isSubmitting}
          />
        </div>
      </FormikProvider>
    </div>
  );
}

export default TrainingDetailsForm;
