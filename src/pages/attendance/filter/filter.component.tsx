import { FormikProps, FormikProvider, useFormik } from "formik";
import { Button, FormDropdownAsync, IDropdownItem } from "loglines-component";
import { useEffect, useState } from "react";
import "./filter.styles.css";
import { useSelector } from "react-redux";
import { dropdownRankCode } from "common/dropdown/dropdown.slice";
import { IAdminSummaryFilter } from "form-validation/admin-filter-summary.validation";
import { ICrewNameDropdownAdditionalData } from "common/dropdown/dropdown.interface";
import FormDropdownAsync2 from "components/FormDropdownAsync2.component";
import useDropdown from "common/dropdown/dropdown.service";
import { authRoleSelector } from "pages/login/login.slice";

function Filter({
  resetHandling,
  formik,
  filterCrewDropdown,
  loadOptionDropdownAsyncFilter,
}: {
  resetHandling: () => void;
  formik: FormikProps<IAdminSummaryFilter>;
  dropdownName?: (search: string) => Promise<IDropdownItem<any>[]>;
  filterCrewDropdown: IDropdownItem<ICrewNameDropdownAdditionalData>[];
  loadOptionDropdownAsyncFilter: (
    filterType: string,
    inputValue?: string | undefined,
  ) => Promise<IDropdownItem<any>[] | undefined>;
}) {
  const [showFilter, setShowFilter] = useState(false);
  const rankOpt = useSelector(dropdownRankCode);
  const dropdownService = useDropdown();
  const userRole = useSelector(authRoleSelector);

  useEffect(() => {
    const timer = setTimeout(() => {
      // dispatch(
      //   setFetchParam({
      //     ...fetchParam,
      //     startDate: formik.values.startDate,
      //     endDate: formik.values.endDate,
      //     userRole: formik.values.userRole,
      //     crewId: formik.values.crewId,
      //     ranksId: formik.values.ranksId,
      //     courseId: formik.values.courseId,
      //     trainingCenterId: formik.values.trainingCenterId,
      //     vesselId: formik.values.vesselId,
      //   })
      // );
    }, 800);

    return () => clearTimeout(timer);
  }, [formik.values]);

  return (
    <div className="w-full md:w-full flex flex-row justify-between gap-[10px] px-5 relative !h-[76px] filter-coaching-admin">
      <FormikProvider value={formik}>
        <>
          <div className="flex flex-row gap-[10px] w-full">
            <div className="pb-[16px] pt-[15px]">
              <Button
                onClick={() => {
                  setShowFilter(!showFilter);
                }}
                icon="ri-filter-line ri-sm"
                className="gap-0 min-w-[50px] flex"
                variant="yansen-secondary"
              />
            </div>

            <div className="px-[10px] border-l themes-border-gray-v2 custom-filter overflow-x-auto w-[calc(100svw-150px)] sm:w-[calc(100svw-150px)]">
              {showFilter && (
                <div className="flex gap-[10px] mx-[10px] min-w-max mt-[3px] pt-[12px]">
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
                    menuPosition={
                      window.innerWidth >= 2880 ? "absolute" : "fixed"
                    }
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
                    menuPosition={
                      window.innerWidth >= 2880 ? "absolute" : "fixed"
                    }
                    parentDivClassName="!mb-0"
                  />
                  {(userRole === "primary_admin_buddy" ||
                    userRole === "admin_buddy") && (
                    <>
                      <FormDropdownAsync
                        name="buddyName"
                        label="Buddy Name"
                        className="!w-[200px]"
                        options={rankOpt}
                        isSearchable={true}
                        isClearable
                        isAsync
                        isMultiSelect
                        defaultOptions
                        loadOptions={(e: string) =>
                          loadOptionDropdownAsyncFilter("buddyName", e)
                        }
                        menuPosition={
                          window.innerWidth >= 2880 ? "absolute" : "fixed"
                        }
                        parentDivClassName="!mb-0"
                      />
                      <FormDropdownAsync
                        name="vesselName"
                        label="Vessel Name"
                        className="!w-[200px]"
                        options={rankOpt}
                        isSearchable={true}
                        isClearable
                        isAsync
                        isMultiSelect
                        defaultOptions
                        loadOptions={(e: string) =>
                          loadOptionDropdownAsyncFilter("vesselName", e)
                        }
                        menuPosition={
                          window.innerWidth >= 2880 ? "absolute" : "fixed"
                        }
                        parentDivClassName="!mb-0"
                      />
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </>
      </FormikProvider>
    </div>
  );
}

export default Filter;
