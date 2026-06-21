import {
  IAdminSummaryFilter,
  useAdminFilterValidation,
} from "form-validation/admin-filter-summary.validation";
import { FormikProps, useFormik } from "formik";
import { useModal } from "loglines-component";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getAdminCT,
  getExcel,
  getPreviewReport,
} from "repository/adminCT.repository";
import {
  reportParamSelector,
  setData,
  setDataHeader,
} from "./coaching-report.slice";
import { IAdminCTSummary } from "repository/interface/adminCT.interface";
import { useCoachingReportFilterValidation } from "form-validation/coaching-report-summary.validation";
import { fecthBlob, monthYearToISO } from "common/common.service";
import { octEndpoints } from "endpoints/oct.endpoint";

function useCoachingReport() {
  const dispatch = useDispatch();
  const filterModalService = useModal();

  //state
  const [loading, setLoading] = useState<boolean>(false);

  // selector
  const fetchParam = useSelector(reportParamSelector);

  const filterValidation = useCoachingReportFilterValidation();
  const formikFilter: FormikProps<IAdminSummaryFilter> =
    useFormik<IAdminSummaryFilter>({
      validationSchema: filterValidation.adminFilterSchema,
      initialValues: filterValidation.initialAdminFilter,
      enableReinitialize: true,
      onSubmit: (values) => {
        console.log("onSubmit");
      },
    });

  const resetHandling = () => {
    formikFilter.setValues(filterValidation.initialAdminFilter);
  };

  const handlePagination = (values: number) => {
    const yearNow = new Date().getFullYear();
    loadData({
      ...fetchParam,
      pageIndex: values,
      pageSize: 20,
      startDate: fetchParam.startDate ? fetchParam.startDate : `01/${yearNow}`,
      endDate: fetchParam.endDate ? fetchParam.endDate : `12/${yearNow}`,
    });
  };

  const loadData = async (parameters: any) => {
    const { recountingData, ...params } = parameters;
    try {
      setLoading(true);
      const response = await getPreviewReport(params, true);
      const newData = response?.data.coachingList as IAdminCTSummary;
      const newMeta = response?.meta as any;
      if (!response) {
        setLoading(false);
        dispatch(
          setData({
            data: [] as IAdminCTSummary,
            meta: {
              page: 0,
              size: 0,
              total_data: 0,
              data_count: 0,
              total_page: 0,
              is_first: false,
              is_last: false,
              start: 0,
              end: 0,
            },
          })
        );
        dispatch(
          setDataHeader({
            amountOfExpiredReport: 0,
            totalCoaching: 0,
            totalCoachingCompleted: 0,
            dateFrom: "",
            dateTo: "",
            currentDate: "",
          })
        );
        return;
      }
      dispatch(
        setData({
          data: newData,
          meta: newMeta,
        })
      );
      dispatch(
        setDataHeader({
          amountOfExpiredReport: response?.data?.amountOfExpiredReport,
          totalCoaching: response?.data?.totalCoaching,
          totalCoachingCompleted: response?.data?.totalCoachingCompleted,
          dateFrom: response?.data?.dateFrom,
          dateTo: response?.data?.dateTo,
          currentDate: response?.data?.currentDate,
        })
      );
      setLoading(false);
    } catch (e) {
      setLoading(false);
      const errorMessage = typeof e !== "string" ? "Something wrong" : e;
      console.error(errorMessage);
    }
  };

  const downloadExcel = async () => {
    try {
      const now = new Date();
      const endpoint = `${octEndpoints.coaching.detail}/export-to-excel`;
      const response = await fecthBlob<
        any,
        {
          TrainingStartDate?: string | null;
          TrainingEndDate?: string | null;
          UtcNow: string;
          OffSetMinutes: number
        }
      >({
        endpoint,
        params: {
          TrainingStartDate: fetchParam.startDate
            ? monthYearToISO(fetchParam.startDate)
            : undefined,
          TrainingEndDate: fetchParam.endDate
            ? monthYearToISO(fetchParam.endDate)
            : undefined,
          UtcNow: now.toISOString(),
          OffSetMinutes: now.getTimezoneOffset()
        },
      });

      // Rename file di FE (misalnya berdasarkan tanggal download)
      const filename = `CoachingReport_${new Date().toISOString().slice(0, 10)}.xlsx`;

      const blob = new Blob([response.data], {
        type: response.headers["content-type"],
      });

      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = filename; // 👈 rename manual di sini
      document.body.appendChild(link);
      link.click();

      window.URL.revokeObjectURL(url);
      document.body.removeChild(link);
    } catch (error) {
      console.error("Error downloading file:", error);
    }
  };

  useEffect(() => {
    const yearNow = new Date().getFullYear();
    loadData({
      ...fetchParam,
      pageIndex: 1,
      pageSize: 20,
      startDate: fetchParam.startDate ? fetchParam.startDate : `01/${yearNow}`,
      endDate: fetchParam.endDate ? fetchParam.endDate : `12/${yearNow}`,
    });
  }, [fetchParam]);

  //   useEffect(() => {
  //     const yearNow = new Date().getFullYear();
  //     loadData({
  //       ...fetchParam,
  //       pageIndex: 1,
  //       pageSize: 20,
  //       startDate: fetchParam.startDate ? fetchParam.startDate : `01/${yearNow}`,
  //       endDate: fetchParam.endDate ? fetchParam.endDate : `12/${yearNow}`
  //     });
  //   }, []);

  return {
    formikFilter,
    filterModalService,
    resetHandling,
    loadData,
    handlePagination,
    downloadExcel,
    loading
  };
}

export default useCoachingReport;
