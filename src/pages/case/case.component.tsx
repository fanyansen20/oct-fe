import Title from "layout/title-container.component";
import Filter from "./filter/filter.component";
import { Table } from "loglines-component";
import { useCaseService } from "./case.service";
import { useNavigate } from "react-router-dom";
import { caseHeader } from "./case.static";
import AssessmentFormModal from "pages/admin-coaching-tracker/components/assessment-modal.component";
import AddCaseForm from "./add-case-form/add-case-form.component";
import { EnumUserBuddyRoles } from "pages/manage-user-care-buddy/manage-user-care-buddy.interface";

function Case() {
  const caseService = useCaseService();
  const {
    createCaseFormik: filterFormik,
    newCaseModalService,
    data,
    meta,
    loading,
    user,
  } = caseService;

  const nav = useNavigate();

  return (
    <div className="container-global content-full-height flex flex-col">
      <Filter caseService={caseService} />
      <div className="flex flex-col w-full min-h-0 max-h-full h-full">
        {/* Consulted Crew */}
        <Title
          title="Consulted Crew"
          className="border-t themes-border-gray-v2"
        />
        <div className="p-4 h-14 flex themes-bg-gray-v1 border-y themes-border-gray-v2 content-center flex-wrap gap-4 flex-row">
          <div className="border-r pr-4 themes-border-gray-v2">
            <p className="text-size-S">Total Record</p>
            <p className="font-bold">{data.totalCount}</p>
          </div>

          {user?.role === EnumUserBuddyRoles.CARE_BUDDY ? (
            <div className="border-r pr-4 themes-border-gray-v2">
              <p className="text-size-S">Vessel Name</p>
              <p className="font-bold">{data.vesselName}</p>
            </div>
          ) : (
            <></>
          )}
        </div>

        <Table
          data={data.items}
          headers={caseHeader}
          loading={loading}
          moduleTitle={""}
          meta3={meta}
          onRowClick={(data) => {
            nav(`/case/details/${data.caseId}`);
          }}
          classNameRowOptionOverlay="overlay-custom"
          className="bg-[#F2EEEB] flex flex-grow min-h-0 max-h-full"
          nextHandling={(page) => {}}
          previousHandling={(page) => {}}
        />
      </div>

      {/* modal create case */}
      <AssessmentFormModal
        modalService={newCaseModalService}
        form={<AddCaseForm caseService={caseService} />}
        isCreate={true}
      />
    </div>
  );
}

export default Case;
