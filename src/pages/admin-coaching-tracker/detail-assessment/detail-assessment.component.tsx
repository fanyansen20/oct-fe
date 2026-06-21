import { FormikProvider } from "formik";
import {
  Button,
  ITableColumn,
  RowOptionOverlay,
  Spinner,
} from "loglines-component";
import "./detail-assessment.styles.css";
import { areaOfWeaknessHeader } from "./detail-assessment.static";
import { metaDummy2 } from "../admin-coaching-tracker.static";
import useDetailAssessment from "./detail-assessment.service";
import {
  setCoachingHistory,
  setFetchParam,
} from "../admin-coaching-tracker.slice";
import { formatDate } from "common/common.service";
import { IFormAOW } from "form-validation/area-of-weakness.validation";
import Table from "components/table/table.component";

function DetailAssessment() {
  const {
    trainingModalService,
    trainingDetailForm,
    crewDetailForm,
    crewModalService,
    areaOfWeaknessForm,
    areaOfWeaknessModalService,
    deleteNotificationForm,
    deleteNotificationModalService,
    submitWeaknessNotification,
    submitNotificationModalService,
    areaOfWeaknessEditForm,
    areaOfWeaknessEditModalService,
    deleteRecordNotificationForm,
    deleteRecordNotificationModalService,
    areaOfWeaknessViewForm,
    coachingHistoryForm,
    coachingHistoryModalService,
    loadCoachingHistoryDetail,
    nav,
    dispatch,
    toast,
    formik,
    formikDetail,
    dataDetail,
    aowDataDetail,
    isSubmitLoading,
    fetchParam,
    loadingPageDetails,
    coachingWeaknessDetailsFormik,
  } = useDetailAssessment();

  const content = (title: string, subTitle: string) => {
    return (
      <div className="pb-[10px]">
        <div className="title">{title}</div>
        <div className="sub-title">{subTitle ? subTitle : "-"}</div>
      </div>
    );
  };

  const rowOptionComponent = (rowData: IFormAOW, closeHandling: () => void) => (
    <div>
      <Button
        onClick={() => {
          const newValue = {
            type: rowData.area ?? "",
            areaOfWeakness: rowData.areaOfWeakness ?? "",
            weaknessId: rowData.coachingWeaknessId ?? "",
          };
          coachingWeaknessDetailsFormik.setValues(newValue);
          areaOfWeaknessEditModalService.openModalHandling();
        }}
        className="!w-full border-none text-left themes-text-gray-v6"
        variant={"default"}
        label="Edit Weakness"
      />
      <Button
        onClick={() => {
          dispatch(
            setFetchParam({
              ...fetchParam,
              weaknessId: rowData.coachingWeaknessId,
            }),
          );
          deleteNotificationModalService.openModalHandling();
        }}
        className="!w-full border-none text-left themes-text-gray-v6"
        variant={"default"}
        label="Delete Weakness"
      />
    </div>
  );

  const actionColumn: ITableColumn<any> = {
    label: "",
    accessor: "",
    sort: false,
    disableRowClick: true,
    className:
      "-ml-5 -mr-3 bg-white hover:bg-white justify-center [&_button.w-btnIconWidth]:hover:bg-white [&_button.w-btnIconWidth]:rounded-none",
    headerClassName: "-ml-5 -mr-3 bg-white hover:bg-white",
    customBuild: (_, rowData) => (
      <RowOptionOverlay
        data={rowData}
        rowOptionComponent={rowOptionComponent}
        className="w-fit !h-fit inline"
      />
    ),
  };

  const customAreaOfWeaknessHeader = [...areaOfWeaknessHeader];

  const getTableHeader = () =>
    dataDetail.coachingStatus === "Draft"
      ? customAreaOfWeaknessHeader
      : areaOfWeaknessHeader;

  const handleBgStatus = (status: string) => {
    switch (status?.toLowerCase()) {
      case "draft":
        return "bg-[#E0E5EF] text-[#525D73] rounded-sm pl-[4px]";
      case "ready for coaching":
        return "bg-[#FFF7DC] text-[#6B540B] rounded-sm pl-[4px]";
      case "in progress":
        return "bg-[#EFF7FF] text-[#003367] rounded-sm pl-[4px]";
      case "completed":
        return "bg-[#DDFBE9] text-[#2F6947] rounded-sm pl-[4px]";
      default:
        return "bg-[#E0E5EF] text-[#525D73] rounded-sm pl-[4px]";
    }
  };

  return (
    <div className="container-global content-full-height flex flex-col">
      {loadingPageDetails ? (
        <Spinner
          label="Please Wait..."
          containweClassName="h-full w-full justify-center"
        />
      ) : (
        <FormikProvider value={formik}>
          <div className="flex flex-grow h-[calc(100%-133px)] w-[calc(100% - 220px)] bg-white">
            <div className="min-w-[240px] mobile:min-w-[50%] gap-[10px] border-r overflow-scroll">
              <div className="p-[20px] border-b">
                <div>Coaching Details</div>
                {content("Coaching ID", `${dataDetail.coachingCode ?? ""}`)}
                <div className="pb-[10px]">
                  <div className="title">Status</div>
                  <div
                    className={`sub-title ${handleBgStatus(dataDetail.coachingStatus ?? "-")}`}
                  >
                    {dataDetail.coachingStatus ?? "-"}
                  </div>
                </div>
                {content(
                  "Duration",
                  `${dataDetail?.coachingPeriod?.startDate ? formatDate(dataDetail?.coachingPeriod?.startDate) : ""} - ${
                    dataDetail?.coachingPeriod?.endDate
                      ? formatDate(dataDetail?.coachingPeriod?.endDate)
                      : ""
                  }`,
                )}
                {content(
                  "Creation Date",
                  `${dataDetail.coachingCreatedDate ? formatDate(dataDetail.coachingCreatedDate) : "-"}`,
                )}
                {content("Summary", `${dataDetail.coachingSummary ?? "-"}`)}
              </div>
              <div className="p-[20px] border-b">
                <div className="flex flex-row justify-between">
                  <div>Training Details</div>
                  <i
                    className={`ri-edit-line cursor-pointer rounded border border-[#C1C9DA] px-2 py-1 ${dataDetail.coachingStatus !== "Draft" && "opacity-50 cursor-not-allowed"}`}
                    onClick={() => {
                      if (dataDetail.coachingStatus === "Draft") {
                        formikDetail.setValues(dataDetail);
                        trainingModalService.openModalHandling();
                      }
                    }}
                  />
                </div>
                {content("Course Name", `${dataDetail.courseCode ?? "-"}`)}
                {content(
                  "Training Center",
                  `${dataDetail.trainingCenterCode ? dataDetail.trainingCenterCode : "-"}`,
                )}
                {content(
                  "Training Date",
                  `${dataDetail.trainingDate ? formatDate(dataDetail.trainingDate) : "-"}`,
                )}
              </div>
              <div className="p-[20px]">
                <div className="flex flex-row justify-between">
                  <div>Crew Details</div>
                  <i
                    className={`ri-edit-line cursor-pointer rounded border border-[#C1C9DA] px-2 py-1 ${dataDetail.coachingStatus !== "Draft" && "opacity-50 cursor-not-allowed"}`}
                    onClick={() => {
                      if (dataDetail.coachingStatus === "Draft") {
                        formikDetail.setValues(dataDetail);
                        crewModalService.openModalHandling();
                      }
                    }}
                  />
                </div>
                {content(
                  "Crew ID",
                  `${dataDetail.crewCode ? dataDetail.crewCode : "-"}`,
                )}
                {content(
                  "Crew Name",
                  `${dataDetail.crewName ? dataDetail.crewName : "-"}`,
                )}
                {content(
                  "Crew Rank",
                  `${dataDetail.crewRank ? dataDetail.crewRank : "-"}`,
                )}
                <div className="bg-[#EFF7FF] flex flex-col p-[10px] gap-[10px]">
                  <div>
                    {dataDetail.vesselName ? dataDetail.vesselName : "TBD"}
                  </div>
                  <div className="flex flex-row justify-between">
                    {content(
                      "On Board Date",
                      `${dataDetail.onBoardDate ? formatDate(dataDetail.onBoardDate) : "-"}`,
                    )}
                    {content(
                      "Off Board Date",
                      `${dataDetail.offBoardDate ? formatDate(dataDetail.offBoardDate) : "-"}`,
                    )}
                  </div>
                </div>
              </div>
            </div>
            <div className="min-w-[240px] mobile:min-w-[50%] flex flex-col w-full md:w-[calc(100%-250px)]">
              <div className="h-[60px] p-4 border-b flex justify-between">
                <div className="mobile:text-[11px] align-middle flex flex-wrap">
                  Area of Weakness
                </div>
                <Button
                  label="Area of Weakness"
                  onClick={() => {
                    if (dataDetail.coachingStatus === "Draft") {
                      coachingWeaknessDetailsFormik.setValues(
                        coachingWeaknessDetailsFormik.initialValues,
                      );
                      areaOfWeaknessModalService.openModalHandling();
                    }
                  }}
                  className={`self-center gap-2 addAow ${dataDetail.coachingStatus === "Draft" ? "" : "opacity-50 cursor-not-allowed"}`}
                  icon="ri-add-line ri-2x"
                  variant="yansen-primary"
                />
              </div>
              {/* Grey Area */}
              <div className="p-4 h-14 mobile:h-[100px] flex themes-bg-gray-v1 border-y themes-border-gray-v2 content-center flex-wrap gap-4 flex-row mobile:flex-col mobile:overflow-x-scroll">
                <div className="border-r pr-4 themes-border-gray-v2">
                  <p className="text-size-S">Total Weakness</p>
                  <p className="font-bold">{dataDetail.totalWeakness ?? 0.0}</p>
                </div>
                <div className="border-r pr-4 themes-border-gray-v2">
                  <p className="text-size-S">Coaching Progress</p>
                  <p className="font-bold">
                    {`${dataDetail?.coachingProgress?.toFixed(2) ?? 0.0}%`}
                  </p>
                </div>
              </div>
              {/* Table */}
              <div className="flex flex-col flex-grow w-full overflow-scroll">
                <Table
                  data={aowDataDetail}
                  headers={getTableHeader()}
                  loading={isSubmitLoading}
                  meta3={metaDummy2}
                  moduleTitle={""}
                  onRowClick={(data) => {
                    dispatch(setCoachingHistory([]));
                    loadCoachingHistoryDetail({
                      coachingId: fetchParam.coachingId,
                      weaknessId: data.coachingWeaknessId,
                    });
                    coachingHistoryModalService.openModalHandling();
                  }}
                  classNameRowOptionOverlay="custom-overlay"
                  className="bg-[#F2EEEB] overflow-auto"
                  usePagination={false}
                  rowOptionComponent={
                    dataDetail?.coachingStatus?.toLowerCase() === "draft"
                      ? rowOptionComponent
                      : undefined
                  }
                  isPrefixOptionComponent={true}
                  useFooter={false}
                />
              </div>
            </div>
          </div>
          <div className={`border-t p-4 flex flex-row justify-between`}>
            <div className="flex flex-row gap-2">
              <Button
                variant="yansen-secondary"
                label="Back"
                onClick={() => {
                  nav(-1);
                }}
              />
              {dataDetail.coachingStatus === "Draft" && (
                <Button
                  label="Delete Record"
                  onClick={() => {
                    deleteRecordNotificationModalService.openModalHandling();
                  }}
                  variant="red"
                />
              )}
            </div>
            <div
              className={`flex flex-row gap-2 ${dataDetail.coachingStatus !== "Draft" && "hidden"}`}
            >
              <Button
                variant="yansen-secondary"
                label="Save as Draft"
                onClick={() => {
                  toast.success(
                    `Saving ${dataDetail.coachingCode} as Draft`,
                    "Success!",
                  );
                  nav(-1);
                }}
              />
              <Button
                label="Submit"
                onClick={() => {
                  if (aowDataDetail.length !== 0) {
                    submitNotificationModalService.openModalHandling();
                  }
                }}
                variant="yansen-primary"
                isDisabled={aowDataDetail.length === 0}
              />
            </div>
          </div>
        </FormikProvider>
      )}

      {/* List of Modal */}
      {trainingDetailForm}
      {crewDetailForm}
      {areaOfWeaknessForm}
      {deleteNotificationForm}
      {submitWeaknessNotification}
      {areaOfWeaknessEditForm}
      {deleteRecordNotificationForm}
      {areaOfWeaknessViewForm}
      {coachingHistoryForm}
    </div>
  );
}

export default DetailAssessment;
