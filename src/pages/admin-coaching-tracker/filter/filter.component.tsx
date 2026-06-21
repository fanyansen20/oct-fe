import { FormikProps, FormikProvider, useFormik } from "formik";
import {
  Button,
  DropdownAsync,
  FormDropdownAsync,
  FormMonthYearPicker,
  IDropdownItem,
  IUseModal,
} from "loglines-component";
import { useEffect, useState } from "react";
import "./filter.styles.css";
import { useDispatch, useSelector } from "react-redux";
import {
  dropdownCoursesSelector,
  dropdownRankCode,
  dropdownTrainingCenterSelector,
  dropdownVesselCode,
} from "common/dropdown/dropdown.slice";
import { IAdminSummaryFilter } from "form-validation/admin-filter-summary.validation";
import {
  adminCTParamSelector,
  setFetchParam,
} from "../admin-coaching-tracker.slice";
import { ICrewNameDropdownAdditionalData } from "common/dropdown/dropdown.interface";
import FormDropdownAsync2 from "components/FormDropdownAsync2.component";
import useDropdown from "common/dropdown/dropdown.service";

function Filter({
  modalService,
  allModal,
  resetHandling,
  formik,
  loadData,
  filterCrewDropdown,
  loadOptionDropdownAsyncFilter,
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
  loadOptionDropdownAsyncFilter: (
    filterType: string,
    inputValue?: string | undefined,
  ) => Promise<IDropdownItem<any>[] | undefined>;
}) {
  const [showFilter, setShowFilter] = useState(false);
  const trainingOpt = useSelector(dropdownTrainingCenterSelector);
  const coursesOpt = useSelector(dropdownCoursesSelector);
  const vesselOpt = useSelector(dropdownVesselCode);
  const rankOpt = useSelector(dropdownRankCode);
  const dispatch = useDispatch();
  const dropdownService = useDropdown();

  const fetchParam = useSelector(adminCTParamSelector);

  useEffect(() => {
    const timer = setTimeout(() => {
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
    }, 800);

    return () => clearTimeout(timer);
  }, [formik.values]);

  return (
    <div className="w-full md:w-full flex flex-row justify-between gap-[10px] px-5 relative h-[76px] filter-coaching-admin">
      <FormikProvider value={formik}>
        <>
          <div className="flex flex-row gap-[10px] w-full">
            <div className="py-3">
              <Button
                onClick={() => {
                  setShowFilter(!showFilter);
                }}
                icon="ri-filter-line ri-sm"
                className="gap-0 min-w-[50px] flex mt-[3px]"
                variant="yansen-secondary"
              />
            </div>

            <div className="py-3 px-[10px] border-l border-r themes-border-gray-v2 custom-filter overflow-x-auto w-[calc(100svw-300px)] sm:w-[calc(100svw-150px)]">
              {showFilter && (
                <div className="flex gap-[10px] mx-[10px] min-w-max mt-[3px]">
                  <FormMonthYearPicker
                    name="startDate"
                    label="Training Start Month"
                    parentDivClassName="!w-[200px] datepicker-custom"
                    isClearable
                  />
                  <FormMonthYearPicker
                    name="endDate"
                    label="Training End Month"
                    parentDivClassName="!w-[200px] datepicker-custom"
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
                  <FormDropdownAsync
                    name="courseId"
                    label="Course Name"
                    className="!w-[200px]"
                    options={coursesOpt}
                    isClearable
                    isSearchable={true}
                    isAsync
                    isMultiSelect
                    defaultOptions
                    loadOptions={(e: string) =>
                      loadOptionDropdownAsyncFilter("courseName", e)
                    }
                    menuPosition={
                      window.innerWidth >= 2880 ? "absolute" : "fixed"
                    }
                    parentDivClassName="!mb-0"
                  />
                  <FormDropdownAsync
                    name="trainingCenterId"
                    label="Training Center"
                    className="!w-[200px]"
                    options={trainingOpt}
                    isClearable
                    isSearchable={true}
                    isAsync
                    isMultiSelect
                    defaultOptions
                    loadOptions={(e: string) =>
                      loadOptionDropdownAsyncFilter("trainingCenter", e)
                    }
                    menuPosition={
                      window.innerWidth >= 2880 ? "absolute" : "fixed"
                    }
                    parentDivClassName="!mb-0"
                  />
                  <FormDropdownAsync
                    name="vesselId"
                    label="Vessel Name"
                    className="!w-[200px]"
                    options={vesselOpt}
                    isClearable
                    isSearchable={true}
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
                </div>
              )}
            </div>
          </div>

          <Button
            variant="yansen-primary"
            label="Crew Record"
            onClick={() => {
              resetHandling();
              modalService.openModalHandling();
            }}
            icon="ri-lg ri-add-fill"
            className="create-record rounded w-full max-w-fit pl-[10px] pr-[10px] mt-3"
          />
        </>
      </FormikProvider>
      {allModal}
    </div>
  );
}

export default Filter;
