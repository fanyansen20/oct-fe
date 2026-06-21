import { FormikProvider } from "formik";
import {
  Button,
  Checkbox,
  FormDropdown,
  FormInput,
  IDropdownItem,
} from "loglines-component";
import { IUseCaseDetails } from "../case-details.interface";
import { IAdditionalDropdownCategory } from "repository/interface/case-dropdown.interface";

function CaseDetailsForm({
  caseDetailsService,
}: {
  caseDetailsService: IUseCaseDetails;
}) {
  const {
    caseDetailsModalService,
    caseDetailsFormik,
    categoryDropdown,
    user,
    data,
    loadDropdownSubCategory,
    subCategoryDropdown,
  } = caseDetailsService;

  return (
    <div className="flex flex-col">
      <FormikProvider value={caseDetailsFormik}>
        <div className="p-5 gap-[10px] flex-wrap flex flex-col">
          {user?.userId === data.case.createdBy && (
            <div className="flex flex-row gap-2 text-size-S">
              <Checkbox
                onChecked={() => {
                  caseDetailsFormik.setFieldValue(
                    "isPrivate",
                    !caseDetailsFormik.values.isPrivate,
                  );
                }}
                isChecked={caseDetailsFormik.values.isPrivate}
              />
              <p>Private</p>
            </div>
          )}
          <FormInput
            label="Date"
            name={"date"}
            placeholder="Enter here"
            disabled
          />
          <FormInput
            label="Subject"
            name={"subject"}
            placeholder="Enter here"
          />
          <FormDropdown<IAdditionalDropdownCategory>
            label="Category"
            name="categoryId"
            placeholder="Enter here"
            parentDivClassName="w-full"
            options={categoryDropdown}
            additionalOnClick={(data) => {
              // load data sub category
              const _data = data as IDropdownItem<IAdditionalDropdownCategory>;
              if (_data) {
                loadDropdownSubCategory(_data?.value.toString());
              }
            }}
          />
          <FormDropdown
            label="Sub Category"
            name="subCategoryId"
            placeholder="Enter here"
            parentDivClassName="w-full"
            options={subCategoryDropdown}
            disabled={caseDetailsFormik.values.categoryId ? false : true}
          />
        </div>
        <div
          className={`p-5 w-full flex justify-between gap-4 border-t border-[#C1C9DA]`}
        >
          <Button
            onClick={() => {
              caseDetailsModalService.closeModalHandling();
            }}
            label={"Discard"}
            variant="red-inverse"
          />
          <Button
            onClick={() => {
              caseDetailsFormik.submitForm();
            }}
            label={"Save"}
            className={`button-yansen-primary`}
            isLoading={caseDetailsFormik.isSubmitting}
          />
        </div>
      </FormikProvider>
    </div>
  );
}

export default CaseDetailsForm;
