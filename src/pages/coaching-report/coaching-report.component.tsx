import { BarLoading, Button, Pagination } from "loglines-component";
import useCoachingReport from "./coaching-report.service";
import Filter from "./filter/filter.component";
import { useSelector } from "react-redux";
import yansenLogo from "assets/img/icons/yansen-full-logo.png";
import {
  reportDataHeaderSelector,
  reportDataSelector,
  reportMetaSelector,
} from "./coaching-report.slice";
import "./coaching-report.style.css";
import { IAdminCTSummary } from "repository/interface/adminCT.interface";
import {
  formatDate,
  formatDateMonth,
  formatDateTime,
} from "common/common.service";
import { authAccessSelector } from "pages/login/login.slice";
import Loading from "components/loading.component";

function CoachingReport() {
  const {
    formikFilter,
    filterModalService,
    resetHandling,
    loadData,
    handlePagination,
    downloadExcel,
    loading,
  } = useCoachingReport();
  const reportData = useSelector(reportDataSelector);
  const reportHeaderData = useSelector(reportDataHeaderSelector);
  const reportMeta = useSelector(reportMetaSelector);
  const user = useSelector(authAccessSelector);

  const Report = () => {
    return (
      <div>
        <div>Coaching Report</div>
        <table className="min-w-full">
          <tbody>
            <tr>
              <td className="title">Date From</td>
              <td className="title">Date To</td>
            </tr>
            <tr>
              <td className="value">
                {reportHeaderData.dateFrom
                  ? formatDateMonth(reportHeaderData.dateFrom)
                  : "-"}
              </td>
              <td className="value">
                {reportHeaderData.dateTo
                  ? formatDateMonth(reportHeaderData.dateTo)
                  : "-"}
              </td>
            </tr>
            <tr>
              <td className="title">Timestamp</td>
              <td className="title">Exported By</td>
            </tr>
            <tr>
              <td className="value">
                {reportHeaderData.currentDate
                  ? formatDateTime(reportHeaderData.currentDate)
                  : "-"}
              </td>
              <td className="value">{user?.data?.name ?? "-"}</td>
            </tr>
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <div className="container-global content-full-height flex flex-col">
      <Filter
        modalService={filterModalService}
        resetHandling={resetHandling}
        formik={formikFilter}
        loadData={loadData}
      />
      <div className="flex flex-col w-full h-full min-h-0">
        {/* Sticky Header */}
        <div className="sticky top-0 z-20 flex flex-row justify-between border-b themes-border-color p-4 bg-white">
          <div className="self-center">Coaching Report Preview</div>
          <Button
            variant="yansen-primary"
            className="flex self-center"
            label="Export to Excel"
            onClick={() => downloadExcel()}
          />
        </div>

        {/* Scrollable Content */}
        <div className="bg-[#F2EEEB] flex flex-grow p-4 min-h-0">
          <div className="bg-white flex flex-grow flex-col p-4 gap-[10px] min-h-0 min-w-0">
            {/* Report Info Box */}
            <div className="flex flex-row justify-between">
              <div className="bg-[#EFF7FF] h-fit w-[333px] p-4">
                <Report />
              </div>
              <div className="content-center relative">
                <img
                  src={yansenLogo}
                  alt="yansen ware logo"
                  className="w-auto h-[60px] object-contain"
                />
              </div>
            </div>

            {/* Scrollable Table Area */}
            <div className="flex-grow overflow-scroll border border-gray-200 shadow w-[calc(100svw-145px)] sm:w-[calc(100svw-65px)]">
              {loading ? (
                <div className="text-gray-500 text-lg flex items-center justify-center h-full">
                  <Loading />
                </div>
              ) : reportData.length === 0 ? (
                <div className="text-gray-500 text-lg flex items-center justify-center h-full">
                  No data found
                </div>
              ) : (
                <table className="min-w-full table-fixed border-collapse text-sm">
                  {/* Header */}
                  <thead className="text-white sticky top-0 z-10">
                    <tr>
                      <th className="bg-[#2766a5] px-3 py-2 text-left whitespace-nowrap font-normal">
                        Crew Name
                      </th>
                      <th className="bg-[#2766a5] px-3 py-2 text-left whitespace-nowrap font-normal">
                        Crew ID
                      </th>
                      <th className="bg-[#2766a5] px-3 py-2 text-left whitespace-nowrap font-normal">
                        Crew Rank
                      </th>
                      <th className="bg-[#2766a5] px-3 py-2 text-left whitespace-nowrap font-normal">
                        Course
                      </th>
                      <th className="bg-[#2766a5] px-3 py-2 text-left whitespace-nowrap font-normal">
                        Training Center
                      </th>
                      <th className="bg-[#2766a5] px-3 py-2 text-left whitespace-nowrap font-normal">
                        Training Date
                      </th>
                      <th className="bg-[#76b791] px-3 py-2 text-left whitespace-nowrap font-normal">
                        Total Weakness
                      </th>
                      <th className="bg-[#76b791] px-3 py-2 text-left whitespace-nowrap font-normal">
                        Status
                      </th>
                      <th className="bg-[#76b791] px-3 py-2 text-left whitespace-nowrap font-normal">
                        Coaching Progress
                      </th>
                      <th className="bg-[#76b791] px-3 py-2 text-left whitespace-nowrap font-normal">
                        Coaching Start Date
                      </th>
                      <th className="bg-[#76b791] px-3 py-2 text-left whitespace-nowrap font-normal">
                        Coaching End Date
                      </th>
                      <th className="bg-[#76b791] px-3 py-2 text-left whitespace-nowrap font-normal">
                        Vessel Name
                      </th>
                      <th className="bg-[#76b791] px-3 py-2 text-left whitespace-nowrap font-normal">
                        Assessor Name
                      </th>
                    </tr>
                  </thead>

                  {/* Body */}
                  <tbody className="divide-y divide-gray-200">
                    {reportData.map((d: IAdminCTSummary, i: number) => (
                      <tr
                        key={i}
                        className={`${i % 2 === 0 ? "bg-white" : "bg-[#eff2f6]"}`}
                      >
                        <td className="px-3 py-2 whitespace-nowrap font-light">
                          {d.crewFullName ?? "-"}
                        </td>
                        <td className="px-3 py-2 whitespace-nowrap font-light">
                          {d.crewCode ?? "-"}
                        </td>
                        <td className="px-3 py-2 whitespace-nowrap font-light">
                          {d.crewRankName ?? "-"}
                        </td>
                        <td className="px-3 py-2 whitespace-nowrap font-light">
                          {d.courseCode ?? "-"}
                        </td>
                        <td className="px-3 py-2 whitespace-nowrap font-light">
                          {d.trainingCenter ?? "-"}
                        </td>
                        <td className="px-3 py-2 whitespace-nowrap font-light">
                          {d.trainingDate ? formatDate(d.trainingDate) : "-"}
                        </td>
                        <td className="px-3 py-2 whitespace-nowrap font-light">
                          {`${d.totalWeakness ?? 0} area`}
                        </td>
                        <td className="px-3 py-2 whitespace-nowrap font-light">
                          {d.coachingStatus ?? "-"}
                        </td>
                        <td className="px-3 py-2 whitespace-nowrap font-light">
                          {`${d.coachingProgress}%`}
                        </td>
                        <td className="px-3 py-2 whitespace-nowrap font-light">
                          {d.coachingStartedAt
                            ? formatDate(d.coachingStartedAt)
                            : "-"}
                        </td>
                        <td className="px-3 py-2 whitespace-nowrap font-light">
                          {d.coachingFinishedAt
                            ? formatDate(d.coachingFinishedAt)
                            : "-"}
                        </td>
                        <td className="px-3 py-2 whitespace-nowrap font-light">
                          {d.vesselName ?? "-"}
                        </td>
                        <td className="px-3 py-2 whitespace-nowrap font-light">
                          {d.assessorName ?? "-"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>

        {/* Sticky Pagination */}
        <div className="sticky bottom-0 z-20 bg-white border-t p-2">
          <Pagination
            nextHandling={(page) => handlePagination(page)}
            previousHandling={(page) => handlePagination(page)}
            meta3={reportMeta}
          />
        </div>
      </div>
    </div>
  );
}

export default CoachingReport;
