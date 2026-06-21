import { FormikProps, FormikProvider, useFormik } from "formik";
import {
  Button,
  FormDropdownAsync,
  FormMonthYearPicker,
  IDropdownItem,
  IUseModal,
} from "loglines-component";
import { useState } from "react";
import "./filter.styles.css";
import { useDispatch, useSelector } from "react-redux";

import { IAdminSummaryFilter } from "form-validation/admin-filter-summary.validation";

// import { reportParamSelector, setFetchParam } from "../crew-care-report.slice";
import FormDropdownAsync2 from "components/FormDropdownAsync2.component";
import { ICrewNameDropdownAdditionalData } from "common/dropdown/dropdown.interface";
import {
  fetchCourse,
  fetchRank,
  fetchVessel,
} from "repository/dropdown.repository";
import useDropdown from "common/dropdown/dropdown.service";
import { dropdownRankCode } from "common/dropdown/dropdown.slice";
import { filterCrewDropdownSelector } from "pages/admin-coaching-tracker/admin-coaching-tracker.slice";

function Filter({
  modalService,
  resetHandling,
  formik,
  loadData,
  dropdownName,
}: {
  modalService: IUseModal;
  resetHandling: () => void;
  formik: FormikProps<IAdminSummaryFilter>;
  loadData: (
    parameters: any,
    formik: FormikProps<IAdminSummaryFilter>,
  ) => Promise<void>;
  dropdownName?: (search: string) => Promise<IDropdownItem<any>[]>;
}) {
  const [showFilter, setShowFilter] = useState(false);
  // const fetchParam = useSelector(reportParamSelector);
  const dispatch = useDispatch();
  const dropdownService = useDropdown();

  const rankOpt = useSelector(dropdownRankCode);
  const filterCrewDropdown = useSelector(filterCrewDropdownSelector);

  const loadOptionDropdownAsyncFilter = async (
    filterType: string,
    inputValue?: string,
  ) => {
    switch (filterType) {
      case "crewName": {
        // Debounce: wait 300ms before fetching
        await new Promise((resolve) => setTimeout(resolve, 300));
        let options =
          await dropdownService.getCrewNameWithoutSaveRedux(inputValue);
        return options;
      }
      case "crewRank": {
        const response = await fetchRank(inputValue);
        if (!response?.isSuccess) return [];
        const dropdown: IDropdownItem<any>[] = response.data.map((d: any) => {
          return {
            label: d.label,
            value: d.value,
          };
        });
        return dropdown;
      }
      case "courseName": {
        const response = await fetchCourse(inputValue);
        if (!response?.isSuccess) return [];
        const dropdown: IDropdownItem<any>[] = response.data.map((d: any) => {
          return {
            label: d.label,
            value: d.value,
            additionalData: { courseCode: d.additionalData.courseCode },
          };
        });
        return dropdown;
      }
    }
  };

  return (
    <div className="flex flex-row h-fit px-[20px] pt-[15px] pb-[16px] gap-2 justify-between flex-wrap  h-[73px] border-b-[1px] border-[#c1c9da] ">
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
                label="Start Month"
                parentDivClassName="!w-[150px] datepicker-custom z-30"
                isClearable
              />
              <FormMonthYearPicker
                name="endDate"
                label="End Month"
                parentDivClassName="!w-[150px] datepicker-custom z-30"
                isClearable
              />
              <FormDropdownAsync2<ICrewNameDropdownAdditionalData>
                name="crewId"
                label="Crew Name"
                options={filterCrewDropdown}
                isClearable
                isSearchable={true}
                isAsync={true}
                loadOptions={async (e: string) => {
                  return await loadOptionDropdownAsyncFilter("crewName", e);
                }}
                fetchSelectedByIds={async (ids) => {
                  return await dropdownService.getCrewNameByIds(
                    ids as unknown as string[],
                  );
                }}
                isMultiSelect
                defaultOptions
                className="w-[200px]"
                menuPosition={window.innerWidth >= 2880 ? "absolute" : "fixed"}
                parentDivClassName="!mb-0"
              />
              <FormDropdownAsync
                name="ranksId"
                label="Crew Rank"
                className="!w-[200px]"
                options={rankOpt}
                isSearchable={true}
                isClearable
                isAsync
                isMultiSelect
                defaultOptions
                loadOptions={(e: string) =>
                  loadOptionDropdownAsyncFilter("crewRank", e)
                }
                menuPosition={window.innerWidth >= 2880 ? "absolute" : "fixed"}
                parentDivClassName="!mb-0"
              />
            </div>
          )}
        </div>
      </FormikProvider>
    </div>
  );
}

export default Filter;
