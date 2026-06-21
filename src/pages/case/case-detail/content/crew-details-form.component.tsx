import { FormikProvider } from "formik";
import { Button, FormInput } from "loglines-component";
import { ICrewNameDropdownAdditionalData } from "common/dropdown/dropdown.interface";
import "./content.style.css";
import { IUseCaseDetails } from "../case-details.interface";
import FormSearchableDropdown from "components/form-searchable-dropdown";
import { IAdditionalCaseCrewDropdown } from "repository/interface/case-dropdown.interface";

function CrewDetailsForm({
  caseDetailsService,
}: {
  caseDetailsService: IUseCaseDetails;
}) {
  const {
    crewDetailsModalService,
    caseCrewDetailsFormik,
    crewNameDropdown,
    crewCodeDropdown,
    crewCaseDropdownLoading,
  } = caseDetailsService;
  return (
    <div className="flex flex-col">
      <FormikProvider value={caseCrewDetailsFormik}>
        <div className="p-5 gap-[10px] flex-wrap flex flex-col">
          <FormSearchableDropdown<ICrewNameDropdownAdditionalData>
            name="crewCode"
            placeholder="Enter here"
            label="Crew ID"
            containerClassName="-top-[16px]"
            options={crewCodeDropdown}
            additionalClick={(data) => {
              // handle
              if (data) {
                caseCrewDetailsFormik.setValues({
                  ...caseCrewDetailsFormik.values,
                  crewId: data?.value?.toString() ?? "",
                  crewCode: data.additionalData?.crewCode?.toString() ?? "",
                  crewName: data.additionalData?.crewName ?? "",
                  crewRank: data.additionalData?.rankName ?? "",
                });
              } else {
                caseCrewDetailsFormik.resetForm();
              }
            }}
            inputType="number"
            isLoading={crewCaseDropdownLoading.code}
          />
          <FormSearchableDropdown<IAdditionalCaseCrewDropdown>
            name="crewName"
            placeholder="Enter here"
            label="Crew Name"
            containerClassName="-top-[16px]"
            options={crewNameDropdown}
            isLoading={crewCaseDropdownLoading.name}
            additionalClick={(data) => {
              // handle
              if (data) {
                caseCrewDetailsFormik.setValues({
                  ...caseCrewDetailsFormik.values,
                  crewId: data?.value.toString() ?? "",
                  crewCode: data.additionalData?.crewCode?.toString() ?? "",
                  crewName: data.label.toString() ?? "",
                  crewRank: data.additionalData?.rankName ?? "",
                });
              } else {
                caseCrewDetailsFormik.resetForm();
              }
            }}
          />
          <FormInput
            label="Crew Rank"
            name={"crewRank"}
            placeholder="Enter here"
            disabled
            parentDivClassName="rank-custom"
          />
        </div>
        <div
          className={`p-5 w-full flex justify-between gap-4 border-t border-[#C1C9DA]`}
        >
          <Button
            onClick={() => {
              crewDetailsModalService.closeModalHandling();
            }}
            label={"Back"}
            className={`button-yansen-secondary`}
          />
          <Button
            onClick={() => {
              caseCrewDetailsFormik.submitForm();
            }}
            label={"Save"}
            className={`button-yansen-primary`}
            isLoading={caseCrewDetailsFormik.isSubmitting}
          />
        </div>
      </FormikProvider>
    </div>
  );
}

export default CrewDetailsForm;
