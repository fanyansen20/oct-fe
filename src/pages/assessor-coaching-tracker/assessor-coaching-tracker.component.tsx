import Title from "layout/title-container.component";
import { Table } from "loglines-component";
import { coachingTrackerHeader } from "./assessor-coaching-tracker.static";
import Filter from "./filter/filter.component";
import useAssessorCT from "./assessor-coaching-tracker.service";
import { useEffect, useRef, useState } from "react";

function AssessorCoachingTracker() {
  const {
    allModal,
    modalService,
    loading,
    formikFilter,
    handlePagination,
    resetHandling,
    nav,
    loadData,
    dropdownService,
    ctAssessorHeaderData,
    ctAssessorMeta,
    ctAssessorData,
    filterCrewDropdown,
    loadFilterCrewDropdown,
  } = useAssessorCT();

  const divRef = useRef<HTMLDivElement | null>(null);
  const [height, setHeight] = useState<number>(0);
  const [width, setWidth] = useState<number>(0);

  useEffect(() => {
    if (divRef.current) {
      setHeight(divRef.current.offsetHeight); // get height in px
      setWidth(divRef.current.offsetWidth); // get height in px
      console.log(height, width);
    }
  }, [divRef.current]);

  return (
    <div
      className="container-global content-full-height flex flex-col"
      ref={divRef}
    >
      <Filter
        modalService={modalService}
        allModal={allModal}
        resetHandling={resetHandling}
        formik={formikFilter}
        loadData={loadData}
        dropdownName={dropdownService.getCrewName}
        filterCrewDropdown={filterCrewDropdown}
        loadFilterCrewDropdown={loadFilterCrewDropdown}
      />
      <div className="flex flex-col w-full h-full">
        {/* Assigned Crew */}
        <Title
          title="Assigned Crew"
          className="border-t themes-border-gray-v2"
        />
        <div className="p-4 h-14 flex themes-bg-gray-v1 border-y themes-border-gray-v2 content-center flex-wrap gap-4 flex-row">
          <div className="border-r pr-4 themes-border-gray-v2">
            <p className="text-size-S">Total Record</p>
            <p className="font-bold">{ctAssessorHeaderData.totalCrew}</p>
          </div>
          <div className="border-r pr-4 themes-border-gray-v2">
            <p className="text-size-S">Vessel Name</p>
            <p className="font-bold">{ctAssessorHeaderData.vesselName}</p>
          </div>
        </div>
        <Table
          data={ctAssessorData}
          headers={coachingTrackerHeader}
          loading={false}
          moduleTitle={""}
          meta3={ctAssessorMeta}
          onRowClick={(data: any) => {
            nav(`/assessor-coaching-tracker/${data.coachingId}`);
          }}
          classNameRowOptionOverlay="overlay-custom"
          className={`bg-[#F2EEEB] h-[calc(${height}-257px)] overflow-auto w-[99vw]`}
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

export default AssessorCoachingTracker;
