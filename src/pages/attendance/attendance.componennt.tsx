import { Button, ITableColumn, Table } from "loglines-component";
import { IManageUser } from "repository/interface/manage-user.interface";
import { attendanceData, metaDummy2 } from "./attendance.data";
import Title from "layout/title-container.component";
import Filter from "./filter/filter.component";
import { useAttendanceService } from "./attendance.service";
import "./attendance.style.css";
import { formatDateTime } from "common/common.service";

function Attendance() {
  const {
    notificatonModal,
    notificatonService,
    filterFormik,
    dropdownService,
    filterCrewDropdown,
    attendanceData,
    attendanceHeader,
    attendanceMeta,
    userRole,
    loadOptionDropdownAsyncFilter,
    handlePagination,
  } = useAttendanceService();

  //   buddyName
  // :
  // ""
  // checkedDate
  // :
  // null
  // crewCode
  // :
  // 52573
  // crewId
  // :
  // "be1933eb-0fd9-4d4e-b287-ecc418c46595"
  // crewName
  // :
  // "AAKASH TAPAS KARMAKAR"
  // crewRank
  // :
  // "CHIEF COOK"
  // vesselName
  // :
  // "yansen MAUNA LOA"

  const header: ITableColumn<any>[] = [
    {
      label: "",
      accessor: "button",
      sort: false,
      width: 130,
      customBuild: (data, x, y, z, rowData) => (
        <div className="flex flex-row gap-2 flex-wrap content-center">
          <Button
            onClick={() => {
              notificatonService.openModalHandling();
            }}
            label={x?.checkInDate === "-" ? "Check-In" : "Checked-In"}
            variant="yansen-secondary"
            className="!h-[20px] check-button"
            isDisabled={x?.checkInDate !== "-"}
          />
        </div>
      ),
    },
    {
      label: "Crew ID",
      accessor: "crewCode",
      width: 100,
      customBuild: (data) => (
        <div className="flex flex-row gap-2 flex-wrap content-center">
          {data ?? "-"}
        </div>
      ),
    },
    {
      label: "Crew Name",
      accessor: "crewName",
      width: 150,
      customBuild: (data) => (
        <div className="flex flex-row gap-2 flex-wrap content-center">
          {data ?? "-"}
        </div>
      ),
    },
    {
      label: "Crew Rank",
      accessor: "crewRank",
      width: 120,
      customBuild: (data) => (
        <div className="flex flex-row gap-2 flex-wrap content-center">
          {data ?? "-"}
        </div>
      ),
    },
    {
      label: "Buddy Name",
      accessor: "buddyName",
      width: 120,
      customBuild: (data) => (
        <div className="flex flex-row gap-2 flex-wrap content-center">
          {data ? (data !== "" ? data : "-") : "-"}
        </div>
      ),
    },
    {
      label: "Vessel Name",
      accessor: "vesselName",
      width: 120,
      customBuild: (data) => (
        <div className="flex flex-row gap-2 flex-wrap content-center">
          {data ?? "-"}
        </div>
      ),
    },
    {
      label: "Check-in Date",
      accessor: "checkedDate",
      customBuild: (data) => (
        <div className="flex flex-row gap-2 flex-wrap content-center">
          {data ? formatDateTime(data) : "-"}
        </div>
      ),
    },
  ];

  return (
    <div className="container-global content-full-height flex flex-col">
      <Filter
        resetHandling={filterFormik.resetForm}
        formik={filterFormik}
        dropdownName={dropdownService.getCrewName}
        filterCrewDropdown={filterCrewDropdown}
        loadOptionDropdownAsyncFilter={loadOptionDropdownAsyncFilter}
      />
      <Title title="Crew Check In" className="border-y themes-border-gray-v2" />
      {userRole === "care_buddy" && (
        <div className="p-4 h-14 flex themes-bg-gray-v1 border-b themes-border-gray-v2 content-center flex-wrap gap-4 flex-row">
          <div className="border-r pr-4 themes-border-gray-v2">
            <p className="text-size-S">Total Record</p>
            <p className="font-bold">{attendanceHeader?.totalCount ?? 0}</p>
          </div>
          <div className="border-r pr-4 themes-border-gray-v2">
            <p className="text-size-S">Vessel Name</p>
            <p className="font-bold">{attendanceHeader?.vesselName ?? ""}</p>
          </div>
        </div>
      )}

      <div className="flex flex-col w-full min-h-0 max-h-full h-full">
        <Table
          data={attendanceData}
          headers={
            userRole === "care_buddy"
              ? header.filter(
                  (h) =>
                    h.accessor !== "vesselName" && h.accessor !== "buddyName",
                )
              : header.filter((h) => h.accessor !== "button")
          }
          moduleTitle={""}
          meta3={attendanceMeta}
          classNameRowOptionOverlay="overlay-custom"
          className="bg-[#F2EEEB] flex flex-grow min-h-0 max-h-full"
          isPrefixOptionComponent={true}
          useFooter={false}
          loading={false}
          colorSort="#2766A5"
          previousHandling={(values) => handlePagination(values)}
          nextHandling={(values) => handlePagination(values)}
        />
      </div>
      {notificatonModal}
    </div>
  );
}

export default Attendance;
