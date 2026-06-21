import { FormikProps, FormikProvider, useFormik } from "formik";
import {
  Button,
  FormMonthYearPicker,
  IDropdownItem,
  IUseModal,
} from "loglines-component";
import { useEffect, useState } from "react";
import "./filter.styles.css";
import { useDispatch, useSelector } from "react-redux";

import { IAdminSummaryFilter } from "form-validation/admin-filter-summary.validation";

import { reportParamSelector, setFetchParam } from "../coaching-report.slice";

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
  const fetchParam = useSelector(reportParamSelector);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(
      setFetchParam({
        ...fetchParam,
        startDate: formik.values.startDate,
        endDate: formik.values.endDate,
      }),
    );
  }, [formik.values]);

  return (
    <div className="flex flex-row h-fit p-4 gap-2 justify-between flex-wrap  border-b-[1px] border-[#c1c9da] ">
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
                parentDivClassName="!w-[150px] datepicker-custom z-30"
                isClearable
              />
              <FormMonthYearPicker
                name="endDate"
                label="Training End Month"
                parentDivClassName="!w-[150px] datepicker-custom z-30"
                isClearable
              />
            </div>
          )}
        </div>
      </FormikProvider>
    </div>
  );
}

export default Filter;
