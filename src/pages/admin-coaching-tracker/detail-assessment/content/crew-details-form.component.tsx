import { FormikProps, FormikProvider } from "formik";
import {
  Button,
  FormInput,
  IDropdownItem,
  IUseModal,
} from "loglines-component";
import "./content.style.css";
import { IResponseData } from "common/common.interface";
import FormSearchableDropdown from "components/form-searchable-dropdown";
import { IAdminCTDetail } from "repository/interface/adminCT.interface";
import { IFormCoachingCrewDetails } from "form-validation/coaching-detail.validation";
import { ICrewNameDropdownAdditionalData } from "common/dropdown/dropdown.interface";
import { useEffect } from "react";

function CrewDetailsForm({
  modalService,
  formik,
  data,
  crewNameDropdown,
  crewCodeDropdown,
  dropdownLoading,
}: {
  formik: FormikProps<IFormCoachingCrewDetails>;
  modalService: IUseModal;
  data: IAdminCTDetail;
  crewNameDropdown: IDropdownItem<ICrewNameDropdownAdditionalData>[];
  crewCodeDropdown: IDropdownItem<ICrewNameDropdownAdditionalData>[];
  dropdownLoading: {
    isCodeLoading: boolean;
    isNameLoading: boolean;
  };
}) {
  useEffect(() => {
    formik.setValues({
      ...formik.values,
      crewId: data?.crewId ?? "",
      crewCode: data.crewCode?.toString() ?? "",
      crewName: data.crewName ?? "",
      crewRank: data.crewRank ?? "",
    });
  }, [modalService.isModalOpen]);

  return (
    <div className="flex flex-col">
      <FormikProvider value={formik}>
        <div className="p-5 gap-[10px] flex-wrap flex flex-col">
          <div className="-mb-[20px]">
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
                    crewCode: data.additionalData?.crewCode.toString() ?? "",
                    crewName: data.additionalData?.crewName.toString() ?? "",
                    crewRank: data.additionalData?.rankName ?? "",
                  });
                } else {
                  formik.resetForm();
                }
              }}
              isLoading={dropdownLoading?.isCodeLoading}
              inputType="number"
            />
            <FormSearchableDropdown<ICrewNameDropdownAdditionalData>
              name="crewName"
              placeholder="Enter Name (Ex. John Doe)"
              label="Crew Name"
              containerClassName="-top-[22px]"
              options={crewNameDropdown}
              additionalClick={(data) => {
                // handle
                if (data) {
                  formik.setValues({
                    ...formik.values,
                    crewId: data?.value.toString() ?? "",
                    crewCode: data.additionalData?.crewCode.toString() ?? "",
                    crewName: data.additionalData?.crewName.toString() ?? "",
                    crewRank: data.additionalData?.rankName ?? "",
                  });
                } else {
                  formik.resetForm();
                }
              }}
              isLoading={dropdownLoading?.isCodeLoading}
            />
          </div>
          <FormInput
            label="Crew Rank"
            name={"crewRank"}
            placeholder="Enter here"
            disabled
          />
        </div>
        <div className="p-5 w-full flex justify-between gap-4 border-t border-[#C1C9DA]">
          <Button
            onClick={() => {
              formik.setValues({
                crewRank: data.crewRank ?? "",
                crewCode: data.crewCode?.toString() ?? "",
                crewName: data.crewName ?? "",
                crewId: data.crewId ?? "",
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

export default CrewDetailsForm;
