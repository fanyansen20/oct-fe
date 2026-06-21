import { FormikProps, FormikProvider, useFormik } from "formik";
import {
  Button,
  FormDropdownAsync,
  FormMonthYearPicker,
  IDropdownItem,
  IUseModal,
} from "loglines-component";
import { useEffect, useState } from "react";
import "./filter.styles.css";
import { useDispatch, useSelector } from "react-redux";
import { IAdminSummaryFilter } from "form-validation/admin-filter-summary.validation";
import FormSearchableDropdown from "components/form-searchable-dropdown";
import {
  assessorCTParamSelector,
  setFetchParam,
} from "../assessor-coaching-tracker.slice";
import { ICrewNameDropdownAdditionalData } from "common/dropdown/dropdown.interface";

function Filter({
  modalService,
  allModal,
  resetHandling,
  formik,
  loadData,
  dropdownName,
  filterCrewDropdown,
  loadFilterCrewDropdown,
}: {
  modalService: IUseModal;
  allModal: JSX.Element;
  resetHandling: () => void;
  formik: FormikProps<IAdminSummaryFilter>;
  loadData: (
    parameters: any,
    formik: FormikProps<IAdminSummaryFilter>,
  ) => Promise<void>;
  dropdownName?: (search: string) => Promise<IDropdownItem<any>[]>;
  filterCrewDropdown: IDropdownItem<ICrewNameDropdownAdditionalData>[];
  loadFilterCrewDropdown: (
    crewName?: string | undefined,
  ) => Promise<IDropdownItem<ICrewNameDropdownAdditionalData>[]>;
}) {
  const [showFilter, setShowFilter] = useState(false);
  const dispatch = useDispatch();
  const fetchParam = useSelector(assessorCTParamSelector);

  useEffect(() => {
    dispatch(
      setFetchParam({
        ...fetchParam,
        startDate: formik.values.startDate,
        endDate: formik.values.endDate,
        userRole: formik.values.userRole,
        crewId: formik.values.crewId,
        ranksId: formik.values.ranksId,
        courseId: formik.values.courseId,
        trainingCenterId: formik.values.trainingCenterId,
        vesselId: formik.values.vesselId,
      }),
    );
  }, [formik.values]);

  return (
    <div className="flex flex-row h-fit p-4 gap-2 justify-between flex-wrap">
      <FormikProvider value={formik}>
        <div className="flex flex-row flex-grow gap-4">
          <Button
            onClick={() => {
              setShowFilter(!showFilter);
            }}
            icon="ri-filter-line ri-sm"
            className="gap-0 min-w-[50px]"
            variant="yansen-secondary"
          />
          {showFilter && (
            <div className="flex flex-row gap-4 w-full h-[40px]">
              <FormMonthYearPicker
                name="startDate"
                label="Training Start Month"
                parentDivClassName="!w-[150px] datepicker-custom"
                isClearable
              />
              <FormMonthYearPicker
                name="endDate"
                label="Training End Month"
                parentDivClassName="!w-[150px] datepicker-custom"
                isClearable
              />
              {/* <FormSearchableDropdown
                name="crewId"
                placeholder="Enter..."
                label="Crew Name"
                containerClassName="-top-[17px] w-[150px]"
                // dropdownName={dropdownName}
              /> */}
              <FormDropdownAsync<ICrewNameDropdownAdditionalData>
                name="crewId"
                label="Crew Name"
                className="!w-[150px]"
                options={filterCrewDropdown}
                defaultValue={filterCrewDropdown}
                isClearable
                isSearchable={true}
                isAsync={true}
                loadOptions={(e: string) =>
                  loadFilterCrewDropdown && loadFilterCrewDropdown(e)
                }
              />
            </div>
          )}
        </div>
      </FormikProvider>
    </div>
  );
}

export default Filter;
