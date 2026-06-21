import { FormikProvider } from "formik";
import {
  Button,
  FormTextarea,
  ITableColumn,
  RowOptionOverlay,
} from "loglines-component";
import "./assessor-detail-assessment.styles.css";
import { areaOfWeaknessHeader } from "./assessor-detail-assessment.static";
import { metaDummy2 } from "../assessor-coaching-tracker.static";
import useDetailAssessment from "./assessor-detail-assessment.service";
import { formatDate } from "common/common.service";
import { IFormAOW } from "form-validation/area-of-weakness.validation";
import { setFetchParam } from "../assessor-coaching-tracker.slice";
import Table from "components/table/table.component";
import { setCoachingHistory } from "pages/admin-coaching-tracker/admin-coaching-tracker.slice";

function AssessorDetailAssessment() {
  const {
    submitWeaknessNotification,
    submitNotificationModalService,
    deleteRecordNotificationForm,
    deleteRecordNotificationModalService,
    areaOfWeaknessViewForm,
    areaOfWeaknessViewModalService,
    gapAddressedForm,
    gapAddressedModalService,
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
  } = useDetailAssessment();

  const submitStatus = () => {
    return aowDataDetail.filter((d) => d.gapAddressed === "Yes").length;
  };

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
            type: formik.values.type,
            area: formik.values.area,
            areaOfWeakness: formik.values.areaOfWeakness,
            coachingWeaknessId: rowData.coachingWeaknessId,
            weaknessId: rowData.weaknessId,
            gapAddress: rowData.gapAddressed,
            remarks: rowData.remarks,
          } as IFormAOW;
          formik.setValues(newValue);
          dispatch(
            setFetchParam({
              ...fetchParam,
              weaknessId: rowData.coachingWeaknessId,
            }),
          );
          gapAddressedModalService.openModalHandling();
        }}
        className="!w-full border-none text-left themes-text-gray-v6"
        variant={"default"}
        label="Update Remarks"
        isDisabled={rowData.gapAddressed === "Yes"}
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
    dataDetail.coachingStatus !== "Completed"
      ? customAreaOfWeaknessHeader
      : areaOfWeaknessHeader;

  const handleBgStatus = (status: string) => {
    switch (status) {
      case "Draft":
        return "bg-[#E0E5EF] text-[#525D73] rounded-sm pl-[4px]";
      case "Ready for Coaching":
        return "bg-[#FFF7DC] text-[#6B540B] rounded-sm pl-[4px]";
      case "In Progress":
        return "bg-[#EFF7FF] text-[#003367] rounded-sm pl-[4px]";
      case "Completed":
        return "bg-[#DDFBE9] text-[#2F6947] rounded-sm pl-[4px]";
      default:
        return "bg-[#E0E5EF] text-[#525D73] rounded-sm pl-[4px]";
    }
  };

  return (
    <div className="container-global h-[calc(100svh-4rem)] flex flex-col">
      <FormikProvider value={formikDetail}>
        <div className="flex flex-grow h-[calc(100%-133px)] w-[calc(100% - 220px)]">
          <div className="min-w-[240px] mobile:min-w-[150px] gap-[10px] border-r overflow-scroll">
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
                    : "TBD"
                }`,
              )}
              {content(
                "Creation Date",
                `${dataDetail.coachingCreatedDate ? formatDate(dataDetail.coachingCreatedDate) : "-"}`,
              )}
              <div className="pb-[10px]">
                <div className="title">Coaching Summary</div>
                {dataDetail.coachingStatus === "Completed" ? (
                  dataDetail.coachingSummary
                ) : (
                  <FormTextarea
                    name="coachingSummary"
                    placeholder="Enter here"
                  />
                )}
              </div>
            </div>
            <div className="p-[20px] border-b">
              <div className="flex flex-row justify-between">
                <div>Training Details</div>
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
          <div className="flex flex-col w-[calc(100svw-240px)]">
            <div className="h-[60px] p-4 border-b flex justify-between">
              <div>Area of Weakness</div>
            </div>
            {/* Grey Area */}
            <div className="p-4 h-14 flex themes-bg-gray-v1 border-y themes-border-gray-v2 content-center flex-wrap gap-4 flex-row">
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
                  dataDetail?.coachingStatus?.toLowerCase() !== "completed"
                    ? rowOptionComponent
                    : undefined
                }
                isPrefixOptionComponent={true}
                useFooter={false}
              />
            </div>
          </div>
        </div>
        <div
          className={`border-t p-4 flex flex-row justify-between w-[100svw]`}
        >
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
            className={`flex flex-row gap-2 ${
              dataDetail.coachingStatus === "Completed" && "hidden"
            }`}
          >
            <Button
              variant="yansen-primary"
              label="Finalise Coaching"
              onClick={async () => {
                // formikDetail.setFieldTouched("coachingSummary", true, true);
                // const errors = await formikDetail.validateForm();
                // if (
                //   Object.keys(errors).length === 0 &&
                //   aowDataDetail.length === submitStatus()
                // ) {
                //   submitNotificationModalService.openModalHandling();
                // }
                // submitNotificationModalService.openModalHandling();
                // handle submit form formik
                formikDetail.submitForm();
              }}
              isDisabled={
                aowDataDetail.length === submitStatus() ? false : true
              }
            />
          </div>
        </div>
      </FormikProvider>

      {/* List of Modal */}
      {submitWeaknessNotification}
      {deleteRecordNotificationForm}
      {areaOfWeaknessViewForm}
      {gapAddressedForm}
      {coachingHistoryForm}
    </div>
  );
}

export default AssessorDetailAssessment;
