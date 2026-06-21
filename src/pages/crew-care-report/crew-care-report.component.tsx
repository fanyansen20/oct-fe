import { Button, Pagination } from "loglines-component";
import useCoachingReport from "./crew-care-report.service";
import yansenLogo from "assets/img/icons/yansen-full-logo.png";
import { formatDateTime } from "common/common.service";
import Loading from "components/loading.component";
import { useCaseService } from "pages/case/case.service";
import moment from "moment";
import Filter from "pages/case/filter/filter.component";
import { EnumCaseSenderType } from "pages/case/case-detail/case-details.interface";

function CrewCareReport() {
  const {
    formikFilter,
    filterModalService,
    resetHandling,
    loadData,
    handlePagination,
    downloadExcel,
    // loading,
  } = useCoachingReport();

  const caseService = useCaseService();
  const {
    createCaseFormik: filterFormik,
    newCaseModalService,
    data,
    meta,
    loading,
    user,
    filterSummaryFormik,
    submitExportCaseToExcel,
  } = caseService;

  const monthYearFormat = (year: number, month: number) =>
    moment().year(year).month(month).format("MMM YYYY");

  const Report = () => {
    return (
      <div>
        <div>Crew Care Report</div>
        <table className="min-w-full">
          <tbody>
            <tr>
              <td className="title">Date From</td>
              <td className="title">Date To</td>
            </tr>
            <tr>
              <td className="value">
                {monthYearFormat(
                  filterSummaryFormik.values?.MonthRange?.start?.year ?? 0,
                  filterSummaryFormik.values?.MonthRange?.start?.month ?? 0,
                )}
              </td>
              <td className="value">
                {monthYearFormat(
                  filterSummaryFormik.values?.MonthRange?.end?.year ?? 0,
                  filterSummaryFormik.values?.MonthRange?.end?.month ?? 0,
                )}
              </td>
            </tr>
            <tr>
              <td className="title">Timestamp</td>
              <td className="title">Exported By</td>
            </tr>
            <tr>
              <td className="value">
                {formatDateTime(new Date().toISOString())}
              </td>
              <td className="value">{user?.name ?? "-"}</td>
            </tr>
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <div className="container-global content-full-height flex flex-col">
      <Filter caseService={caseService} />
      <div className="flex flex-col w-full h-full min-h-0">
        {/* Sticky Header */}
        <div className="sticky flex flex-row justify-between border-b themes-border-color p-4 bg-white border-t">
          <div className="self-center">Crew Care Report Preview</div>
          <Button
            variant="yansen-primary"
            className="flex self-center"
            label="Export to Excel"
            onClick={() => {
              submitExportCaseToExcel({});
            }}
            isDisabled={data.items.length ? false : true}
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
              ) : data.items.length === 0 ? (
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
                      <th className="bg-[#76b791] px-3 py-2 text-left whitespace-nowrap font-normal">
                        Case ID
                      </th>
                      <th className="bg-[#76b791] px-3 py-2 text-left whitespace-nowrap font-normal">
                        Subject
                      </th>
                      <th className="bg-[#76b791] px-3 py-2 text-left whitespace-nowrap font-normal">
                        Buddy Name
                      </th>
                      <th className="bg-[#76b791] px-3 py-2 text-left whitespace-nowrap font-normal">
                        Vessel Name
                      </th>
                      <th className="bg-[#76b791] px-3 py-2 text-left whitespace-nowrap font-normal">
                        Case Created Date
                      </th>
                      <th className="bg-[#76b791] px-3 py-2 text-left whitespace-nowrap font-normal">
                        Resolve Date
                      </th>
                      <th className="bg-[#76b791] px-3 py-2 text-left whitespace-nowrap font-normal">
                        Case Category
                      </th>
                      <th className="bg-[#76b791] px-3 py-2 text-left whitespace-nowrap font-normal">
                        Sub Category
                      </th>
                      <th className="bg-[#76b791] px-3 py-2 text-left whitespace-nowrap font-normal">
                        Stage
                      </th>
                      <th className="bg-[#76b791] px-3 py-2 text-left whitespace-nowrap font-normal">
                        Remarks
                      </th>
                    </tr>
                  </thead>

                  {/* Body */}
                  <tbody className="divide-y divide-gray-200">
                    {data.items.map((d, i: number) => {
                      const listRemarkFilter = d.listRemarks.filter(
                        (item) => item.senderType !== EnumCaseSenderType.SYSTEM,
                      );

                      return (
                        <tr
                          key={i}
                          className={`${i % 2 === 0 ? "bg-white" : "bg-[#eff2f6]"}`}
                        >
                          <td className="px-3 py-2 whitespace-nowrap font-light align-top ">
                            {d.crewName ?? "-"}
                          </td>
                          <td className="px-3 py-2 whitespace-nowrap font-light align-top">
                            {d.crewCode ?? "-"}
                          </td>
                          <td className="px-3 py-2 whitespace-nowrap font-light align-top">
                            {d.crewRank ?? "-"}
                          </td>
                          <td className="px-3 py-2 whitespace-nowrap font-light align-top">
                            {d.caseCode ?? "-"}
                          </td>
                          <td className="px-3 py-2 whitespace-nowrap font-light align-top">
                            {d.subject ?? "-"}
                          </td>
                          <td className="px-3 py-2 whitespace-nowrap font-light align-top">
                            {d.buddyName ?? "-"}
                          </td>
                          <td className="px-3 py-2 whitespace-nowrap font-light align-top">
                            {d.vesselName ?? "-"}
                          </td>
                          <td className="px-3 py-2 whitespace-nowrap font-light align-top">
                            {d.consultationDate
                              ? formatDateTime(d.consultationDate)
                              : "-"}
                          </td>
                          <td className="px-3 py-2 whitespace-nowrap font-light align-top">
                            {d.resolveDate
                              ? formatDateTime(d.resolveDate)
                              : "-"}
                          </td>
                          <td className="px-3 py-2 whitespace-nowrap font-light align-top">
                            {d.caseCategory ?? "-"}
                          </td>
                          <td className="px-3 py-2 whitespace-nowrap font-light align-top">
                            {d.caseSubCategory ?? "-"}
                          </td>
                          <td className="px-3 py-2 whitespace-nowrap font-light align-top">
                            {d.stageStatus ?? "-"}
                          </td>
                          <td className="px-3 py-2 whitespace-nowrap font-light  align-top">
                            {listRemarkFilter.length
                              ? listRemarkFilter.map((item, idx) =>
                                  item.senderType !==
                                  EnumCaseSenderType.SYSTEM ? (
                                    <div>
                                      Remarks {idx + 1}: {item.remarks}
                                    </div>
                                  ) : (
                                    <></>
                                  ),
                                )
                              : "-"}
                          </td>
                        </tr>
                      );
                    })}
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
            meta3={meta}
          />
        </div>
      </div>
    </div>
  );
}

export default CrewCareReport;
