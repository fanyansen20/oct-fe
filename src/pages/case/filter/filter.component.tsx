import { FormikProvider } from "formik";
import { Button } from "loglines-component";
import { useState } from "react";
import "./filter.styles.css";
import { IUseCase } from "../case.interface";
import { EnumUserBuddyRoles } from "pages/manage-user-care-buddy/manage-user-care-buddy.interface";
import FormDropdownAsync2 from "components/FormDropdownAsync2.component";
import FormMonthYearPicker from "components/month-picker/form-month-year-picker.component";

function Filter({ caseService }: { caseService: IUseCase }) {
  const [showFilter, setShowFilter] = useState(false);

  const {
    newCaseModalService,
    createCaseFormik: filterFormik,
    filterSummaryFormik,
    loadOptionDropdownAsyncFilter,
    crewNameDropdown,
    crewRankDropdown,
    user,
    crewsName,
    vesselCode,
    buddyNameDropdown,
  } = caseService;

  return (
    <div className="w-full md:w-full flex flex-row justify-between px-5 relative !h-[76px] filter-coaching-admin">
      <FormikProvider value={filterSummaryFormik}>
        <>
          <div className="flex flex-row gap-[10px] w-full">
            <div className="pb-[16px] pt-[12px]">
              <Button
                onClick={() => {
                  setShowFilter(!showFilter);
                }}
                icon="ri-filter-line ri-sm"
                className="gap-0 min-w-[50px] flex mt-[3px]"
                variant="yansen-secondary"
              />
            </div>

            <div
              className={`py-3 border-l themes-border-gray-v2 custom-filter overflow-x-auto ${user?.role === EnumUserBuddyRoles.CARE_BUDDY ? "w-[calc(100svw-300px)] sm:w-[calc(100svw-150px)]" : ""}`}
            >
              <div
                className={`${showFilter ? "flex" : "hidden"} gap-[10px] mx-[10px] min-w-max mt-[3px]`}
              >
                <FormMonthYearPicker
                  name="MonthRange"
                  label="Month Range"
                  formStyle={{
                    container: "!w-[200px]",
                  }}
                />
                <FormDropdownAsync2
                  name="CrewIds"
                  label="Crew Name"
                  options={
                    user?.role === EnumUserBuddyRoles.CARE_BUDDY
                      ? crewNameDropdown
                      : crewsName
                  }
                  isClearable
                  isSearchable={true}
                  isAsync={true}
                  loadOptions={async (e: string) => {
                    return await loadOptionDropdownAsyncFilter("crewName", e);
                  }}
                  isMultiSelect
                  defaultOptions
                  className="w-[200px]"
                  menuPosition={
                    window.innerWidth >= 2880 ? "absolute" : "fixed"
                  }
                  parentDivClassName="!mb-0"
                />
                <FormDropdownAsync2
                  name="RankIds"
                  label="Crew Rank"
                  className="!w-[200px]"
                  options={crewRankDropdown}
                  isSearchable={true}
                  isClearable
                  isAsync
                  isMultiSelect
                  defaultOptions
                  loadOptions={async (e: string) => {
                    return await loadOptionDropdownAsyncFilter("crewRank", e);
                  }}
                  menuPosition={
                    window.innerWidth >= 2880 ? "absolute" : "fixed"
                  }
                  parentDivClassName="!mb-0"
                />
                {user?.role !== EnumUserBuddyRoles.CARE_BUDDY && (
                  <>
                    <FormDropdownAsync2
                      name="BuddyCrewIds"
                      label="Buddy Name"
                      className="!w-[200px]"
                      options={buddyNameDropdown}
                      isSearchable={true}
                      isClearable
                      isAsync
                      isMultiSelect
                      defaultOptions
                      loadOptions={async (e: string) => {
                        return await loadOptionDropdownAsyncFilter(
                          "buddyName",
                          e,
                        );
                      }}
                      menuPosition={
                        window.innerWidth >= 2880 ? "absolute" : "fixed"
                      }
                      parentDivClassName="!mb-0"
                    />
                    <FormDropdownAsync2
                      name="VesselIds"
                      label="Vessel Name"
                      className="!w-[200px]"
                      options={vesselCode}
                      isSearchable={true}
                      isClearable
                      isAsync
                      isMultiSelect
                      defaultOptions
                      loadOptions={async (e: string) => {
                        return await loadOptionDropdownAsyncFilter(
                          "vesselName",
                          e,
                        );
                      }}
                      menuPosition={
                        window.innerWidth >= 2880 ? "absolute" : "fixed"
                      }
                      parentDivClassName="!mb-0"
                    />
                  </>
                )}
              </div>
            </div>
          </div>

          {user?.role === EnumUserBuddyRoles.CARE_BUDDY && (
            <div className="w-full border-l pl-4">
              <Button
                variant="yansen-primary"
                label="Create Case"
                onClick={() => {
                  newCaseModalService.openModalHandling();
                }}
                icon="ri-lg ri-add-fill"
                className="create-record rounded w-full max-w-fit pl-[10px] pr-[10px] mt-3"
              />
            </div>
          )}
        </>
      </FormikProvider>
    </div>
  );
}

export default Filter;
