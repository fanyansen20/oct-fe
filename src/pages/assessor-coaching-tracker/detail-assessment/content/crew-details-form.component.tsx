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

function CrewDetailsForm({
  modalService,
  formik,
  submit,
  data,
  dropdownCode,
  dropdownName,
}: {
  formik: FormikProps<IAdminCTDetail>;
  modalService: IUseModal;
  submit: () => Promise<IResponseData<any> | undefined>;
  data: IAdminCTDetail;
  dropdownName?: (search: string) => Promise<IDropdownItem<any>[]>;
  dropdownCode?: (search: string) => Promise<IDropdownItem<any>[]>;
}) {
  return (
    <div className="flex flex-col">
      <FormikProvider value={formik}>
        <div className="p-5 gap-[10px] flex-wrap flex flex-col">
          <div className="-mb-[20px]">
            <FormSearchableDropdown
              name="crewCode"
              placeholder="Enter Code (Ex. 11111)"
              label="Crew Code"
              containerClassName="-top-[16px]"
              additionalDataHandling={(value) => {
                const _value = value as any;
                formik.setValues({
                  ...formik.values,
                  crewId: _value?.value as string,
                  crewCode: _value?.label,
                  crewName: _value?.additionalData.crewName as string,
                  crewRank: _value?.additionalData.rankName,
                });
              }}
              // value={{
              //   label: formik.values.crewCode?.toString() ?? "",
              //   value: formik.values.crewId ?? "",
              // }}
              // dropdownCode={dropdownCode}
            />
            <FormSearchableDropdown
              name="crewName"
              placeholder="Enter Name (Ex. John Doe)"
              label="Crew Name"
              containerClassName="-top-[22px]"
              additionalDataHandling={(value) => {
                const _value = value as any;
                formik.setValues({
                  ...formik.values,
                  crewId: _value?.value as string,
                  crewCode: _value?.additionalData.crewCode,
                  crewName: _value?.label as string,
                  crewRank: _value?.additionalData.rankName,
                });
              }}
              // value={{
              //   label: formik.values.crewName ?? "",
              //   value: formik.values.crewId ?? "",
              // }}
              // dropdownName={dropdownName}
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

export default CrewDetailsForm;
