import Title from "layout/title-container.component";
import { Table } from "loglines-component";
import { assementTrackerHeader } from "./admin-coaching-tracker.static";
import Filter from "./filter/filter.component";
import useAssessment from "./admin-coaching-tracker.service";
import "./admin-coaching-tracker.style.css";
import { useDispatch, useSelector } from "react-redux";
import {
  adminCTDataHeaderSelector,
  adminCTDataSelector,
  adminCTMetaSelector,
  setFetchParam,
} from "./admin-coaching-tracker.slice";
import { IAdminCTSummary } from "repository/interface/adminCT.interface";
import useDropdown from "common/dropdown/dropdown.service";

function AdminCoachingTracker() {
  const dispatch = useDispatch();
  const {
    allModal,
    modalService,
    loading,
    formikFilter,
    handlePagination,
    resetHandling,
    nav,
    loadData,
    loadFilterCrewDropdown,
    filterCrewDropdown,
    loadOptionDropdownAsyncFilter
  } = useAssessment();
  const ctAdminData = useSelector(adminCTDataSelector);
  const ctAdminHeaderData = useSelector(adminCTDataHeaderSelector);
  const ctAdminMeta = useSelector(adminCTMetaSelector);
  const dropdownService = useDropdown()

  return (
    <div className="container-global content-full-height flex flex-col">
      <Filter
        modalService={modalService}
        allModal={allModal}
        resetHandling={resetHandling}
        formik={formikFilter}
        loadData={loadData}
        dropdownName={dropdownService.getCrewName}
        filterCrewDropdown={filterCrewDropdown}
        loadOptionDropdownAsyncFilter={loadOptionDropdownAsyncFilter}
      />
      <div className="flex flex-col w-full min-h-0 max-h-full h-full">
        {/* Assigned Crew */}
        <Title
          title="Assigned Crew"
          className="border-t themes-border-gray-v2"
        />
        <div className="p-4 h-14 flex themes-bg-gray-v1 border-y themes-border-gray-v2 content-center flex-wrap gap-4 flex-row">
          <div className="border-r pr-4 themes-border-gray-v2">
            <p className="text-size-S">Total Record</p>
            <p className="font-bold">
              {ctAdminHeaderData.totalCrew ? ctAdminHeaderData.totalCrew : "-"}
            </p>
          </div>
          <div className="border-r pr-4 themes-border-gray-v2">
            <p className="text-size-S">Amount of Expired Certifications</p>
            <p className="font-bold">
              {ctAdminHeaderData.amountOfExpiredReport
                ? ctAdminHeaderData.amountOfExpiredReport
                : "-"}
            </p>
          </div>
        </div>
        <Table
          data={ctAdminData}
          headers={assementTrackerHeader}
          loading={loading}
          moduleTitle={""}
          meta3={ctAdminMeta}
          onRowClick={(data: IAdminCTSummary) => {
            dispatch(setFetchParam({ uuid: data.coachingId }));
            nav(`/coaching-tracker/${data.coachingId}`);
          }}
          classNameRowOptionOverlay="overlay-custom"
          className="bg-[#F2EEEB] flex flex-grow min-h-0 max-h-full"
          nextHandling={(page) => {
            handlePagination(page);
          }}
          previousHandling={(page) => {
            handlePagination(page);
          }}
        />
      </div>
    </div>
  );
}

export default AdminCoachingTracker;
