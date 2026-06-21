import { FormikProps, FormikProvider } from "formik";
import {
  Button,
  FormDatePicker,
  FormInput,
  IDropdownItem,
  IUseModal,
} from "loglines-component";
import { useEffect } from "react";
import "./create-form.style.css";
import { useSelector } from "react-redux";
import {
  dropdownCoursesSelector,
  dropdownTrainingCenterSelector,
} from "common/dropdown/dropdown.slice";
import { IFormNewRecord } from "form-validation/new-record.validation";
import useDropdown from "common/dropdown/dropdown.service";
import FormSearchableDropdown from "components/form-searchable-dropdown";
import FormDropdown from "components/form-dropdown.component";
import { ICrewNameDropdownAdditionalData } from "common/dropdown/dropdown.interface";

const CreateForm = ({
  formik,
  modalService,
  crewNameDropdown = [],
  crewCodeDropdown = [],
  dropdownLoading,
}: {
  formik: FormikProps<IFormNewRecord>;
  modalService: IUseModal;
  crewNameDropdown?: IDropdownItem<ICrewNameDropdownAdditionalData>[];
  crewCodeDropdown?: IDropdownItem<ICrewNameDropdownAdditionalData>[];
  dropdownLoading?: {
    isCodeLoading: boolean;
    isNameLoading: boolean;
  };
}) => {
  const trainingOpt = useSelector(dropdownTrainingCenterSelector);
  const coursesOpt = useSelector(dropdownCoursesSelector);
  const dropdownService = useDropdown();

  const fetchCrewCodes = async (search: string) => {
    const data = (await dropdownService.getCrewCode(search ?? "")) ?? []; // fallback to []
    return data.map((item: any) => ({
      label: item.name,
      value: item.code,
    }));
  };

  useEffect(() => {
    if (modalService.isModalOpen) {
      formik.resetForm();
    }
  }, [modalService.isModalOpen]);

  return (
    <div className="flex flex-col border border-[#C1C9DA] rounded">
      <FormikProvider value={formik}>
        <div className="flex flex-row">
          <div className="w-[250px]">
            <div className="p-4 border-r border-b border-[#C1C9DA]">
              Crew Details
            </div>
            <div className="p-4 flex flex-wrap border-r border-[#C1C9DA] gap-[10px]">
              <div className="-mb-[20px] w-full">
                <FormSearchableDropdown<ICrewNameDropdownAdditionalData>
                  name="crewCode"
                  placeholder="Enter Code (Ex. 11111)"
                  label="Crew Code"
                  containerClassName="-top-[16px]"
                  options={crewCodeDropdown}
                  additionalClick={(data) => {
                    // handle
                    if (data) {
                      formik.setValues({
                        ...formik.values,
                        crewId: data?.value.toString() ?? "",
                        crewCode: data.additionalData?.crewCode ?? 0,
                        crewName:
                          data.additionalData?.crewName.toString() ?? "",
                        crewRank: data.additionalData?.rankName ?? "",
                      });
                    } else {
                      formik.resetForm();
                    }
                  }}
                  inputType="number"
                  isLoading={dropdownLoading?.isCodeLoading}
                />
                <FormSearchableDropdown
                  name="crewName"
                  placeholder="Enter Name (Ex. John Doe)"
                  label="Crew Name"
                  containerClassName="-top-[22px]"
                  options={crewNameDropdown}
                  isLoading={dropdownLoading?.isNameLoading}
                  additionalClick={(data) => {
                    // handle
                    if (data) {
                      formik.setValues({
                        ...formik.values,
                        crewId: data?.value.toString() ?? "",
                        crewCode: data.additionalData?.crewCode ?? 0,
                        crewName:
                          data.additionalData?.crewName.toString() ?? "",
                        crewRank: data.additionalData?.rankName ?? "",
                      });
                    } else {
                      formik.resetForm();
                    }
                  }}
                />
              </div>
              <FormInput
                label="Crew Rank"
                name="crewRank"
                placeholder="Enter here"
                parentDivClassName="w-full testtt"
                disabled
              />
              <FormInput
                label="Date"
                name="dateCreated"
                placeholder="Enter here"
                parentDivClassName="w-full"
                disabled
              />
            </div>
          </div>
          <div className="w-[250px]">
            <div className="p-4 border-b border-[#C1C9DA]">Course Details</div>
            <div className="p-4 flex flex-wrap flex-grow gap-[10px]">
              <FormDropdown
                label="Course Name"
                name="courseId"
                placeholder="Enter here"
                parentDivClassName="w-full"
                options={coursesOpt}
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
                name="trainingDate"
                placeholder="Enter here"
                parentDivClassName="datepicker-custom w-full"
                isRange={false}
                maxDate={new Date()}
              />
            </div>
          </div>
        </div>
        {/* Button */}
        <div className="p-4 flex justify-between border-t border-[#C1C9DA]">
          <Button
            label="Discard"
            onClick={() => {
              modalService.closeModalHandling();
              formik.resetForm();
            }}
            className="button-yansen-secondary"
          />
          <Button
            label="Save"
            onClick={() => {
              formik.submitForm();
            }}
            className="button-yansen-primary"
            isLoading={formik.isSubmitting}
          />
        </div>
      </FormikProvider>
    </div>
  );
};

export default CreateForm;
