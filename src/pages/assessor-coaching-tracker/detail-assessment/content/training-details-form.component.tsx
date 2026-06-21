import { IResponseData } from "common/common.interface";
import FormDropdown from "components/form-dropdown.component";
import { useToast } from "context/Toast.context";
import { isToday } from "date-fns";
import { FormikProps, FormikProvider } from "formik";
import { use } from "i18next";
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
  submit,
}: {
  formik: FormikProps<IAdminCTDetail>;
  data: IAdminCTDetail;
  modalService: IUseModal;
  trainingOpt: IDropdownItem<any>[];
  courseOpt: IDropdownItem<any>[];
  submit: () => Promise<IResponseData<any> | undefined>;
}) {
  const toast = useToast();
  const course = courseOpt.filter(
    (d) => d.additionalData.courseCode === formik.values.courseCode,
  );

  useEffect(() => {
    if (formik.values.courseId !== "") {
      formik.setFieldValue("courseId", course?.[0]?.value);
    }
  }, [formik.values.courseCode]);

  return (
    <div className="flex flex-col">
      <FormikProvider value={formik}>
        <div className="p-5 gap-[10px] flex-wrap flex flex-col">
          <FormDropdown
            label="Course Name"
            name="courseId"
            placeholder="Enter here"
            parentDivClassName="create-action"
            options={courseOpt}
          />
          <FormDropdown
            label="Training Center"
            name="trainingCenterId"
            placeholder="Enter here"
            parentDivClassName="create-action"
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
              formik.setValues(data);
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
            label="Save"
            className="button-yansen-primary"
          />
        </div>
      </FormikProvider>
    </div>
  );
}

export default TrainingDetailsForm;
