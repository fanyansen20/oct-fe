import { Button, Checkbox, FormInput, IDropdownItem } from "loglines-component";
import { useEffect } from "react";
import FormSearchableDropdown from "components/form-searchable-dropdown";
import FormDropdown from "components/form-dropdown.component";
import { ICrewNameDropdownAdditionalData } from "common/dropdown/dropdown.interface";
import { IUseCase } from "../case.interface";
import { FormikProvider } from "formik";
import {
  IAdditionalCaseCrewDropdown,
  IAdditionalDropdownCategory,
} from "repository/interface/case-dropdown.interface";

const AddCaseForm = ({ caseService }: { caseService: IUseCase }) => {
  const {
    createCaseFormik,
    newCaseModalService,
    categoryDropdown,
    crewNameDropdown,
    crewCodeDropdown,
    crewCaseDropdownLoadiong,
    loadDropdownSubCategory,
    subCategoryDropdown,
  } = caseService;

  useEffect(() => {
    if (newCaseModalService.isModalOpen) {
      createCaseFormik.resetForm();
    }
  }, [newCaseModalService.isModalOpen]);

  return (
    <div className="flex flex-col border border-[#C1C9DA] rounded">
      <FormikProvider value={createCaseFormik}>
        <div className="flex flex-row">
          <div className="w-[250px]">
            <div className="p-4 border-b border-[#C1C9DA]">Crew Details</div>
            <div className="p-4 flex gap-3 flex-col">
              <div className="h-[42px]">
                <FormSearchableDropdown<ICrewNameDropdownAdditionalData>
                  name="crewCode"
                  placeholder="Enter Code (Ex. 11111)"
                  label="Crew ID"
                  containerClassName="-top-[15px]"
                  options={crewCodeDropdown}
                  additionalClick={(data) => {
                    // handle
                    if (data) {
                      createCaseFormik.setValues({
                        ...createCaseFormik.values,
                        crewId: data?.value?.toString() ?? "",
                        crewCode:
                          data.additionalData?.crewCode?.toString() ?? "",
                        crewName: data.additionalData?.crewName ?? "",
                        crewRank: data.additionalData?.rankName ?? "",
                      });
                    } else {
                      createCaseFormik.resetForm();
                    }
                  }}
                  inputType="number"
                  isLoading={crewCaseDropdownLoadiong.code}
                />
              </div>
              <div className="h-[42px]">
                <FormSearchableDropdown<IAdditionalCaseCrewDropdown>
                  name="crewName"
                  placeholder="Enter Name (Ex. John Doe)"
                  label="Crew Name"
                  containerClassName="-top-[15px]"
                  options={crewNameDropdown}
                  isLoading={crewCaseDropdownLoadiong.name}
                  additionalClick={(data) => {
                    // handle
                    if (data) {
                      createCaseFormik.setValues({
                        ...createCaseFormik.values,
                        crewId: data?.value.toString() ?? "",
                        crewCode:
                          data.additionalData?.crewCode?.toString() ?? "",
                        crewName: data.label.toString() ?? "",
                        crewRank: data.additionalData?.rankName ?? "",
                      });
                    } else {
                      createCaseFormik.resetForm();
                    }
                  }}
                />
              </div>
              <FormInput
                label="Crew Rank"
                name="crewRank"
                placeholder="Enter here"
                parentDivClassName="w-full !mb-0"
                disabled
              />
            </div>
          </div>
          <div className="w-[250px]">
            <div className="p-4 border-b border-l border-[#C1C9DA]">
              Case Details
            </div>
            <div className="p-4 flex flex-col gap-3 border-l border-[#C1C9DA]">
              <div className="flex flex-row gap-2 text-size-XS">
                <Checkbox
                  onChecked={() => {
                    const isPrivateValue = createCaseFormik.values.isPrivate;
                    createCaseFormik.setFieldValue(
                      "isPrivate",
                      !isPrivateValue,
                    );
                  }}
                />
                <p>Private</p>
              </div>
              <FormInput
                label="Date"
                name="date"
                placeholder="Enter here"
                parentDivClassName="!mb-0 w-full"
                disabled
              />
              <FormInput
                label="Subject"
                name="subject"
                placeholder="Enter here"
                parentDivClassName="!mb-0 w-full"
              />
              <FormDropdown<IAdditionalDropdownCategory>
                label="Category"
                name="categoryId"
                placeholder="Enter here"
                parentDivClassName="!mb-0 w-full"
                options={categoryDropdown}
                additionalOnClick={(data) => {
                  // load data sub category
                  const _data =
                    data as IDropdownItem<IAdditionalDropdownCategory>;
                  if (_data) {
                    loadDropdownSubCategory(_data?.value.toString());
                  }
                }}
              />
              <FormDropdown
                label="Sub Category"
                name="subCategoryId"
                placeholder="Enter here"
                parentDivClassName="!mb-0 w-full"
                options={subCategoryDropdown}
                disabled={createCaseFormik.values.categoryId ? false : true}
              />
            </div>
          </div>
        </div>
        {/* Button */}
        <div className="p-4 flex justify-between border-t border-[#C1C9DA]">
          <Button
            label="Discard"
            onClick={() => {
              newCaseModalService.closeModalHandling();
              createCaseFormik.resetForm();
            }}
            className="button-yansen-secondary"
          />
          <Button
            label="Save"
            onClick={() => {
              createCaseFormik.submitForm();
            }}
            className="button-yansen-primary"
            isLoading={createCaseFormik.isSubmitting}
          />
        </div>
      </FormikProvider>
    </div>
  );
};

export default AddCaseForm;
