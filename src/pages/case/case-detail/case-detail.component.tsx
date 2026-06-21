import { Button, FormTextarea, Spinner } from "loglines-component";
import { BadgeProps, BadgesType, EnumCaseStatus } from "../case.interface";
import { useCaseDetailService } from "./case-detail.service";
import { FormikProvider } from "formik";
import { useNavigate } from "react-router-dom";
import { formatDateTime } from "common/common.service";
import AssessmentFormModal2 from "components/assessment-modal-2.component";
import CrewDetailsForm from "./content/crew-details-form.component";
import CaseDetailsForm from "./content/case-details-form.component";
import Notification from "./content/notification.component";
import {
  EnumCaseActions,
  EnumCaseSenderType,
  EnumRemarksSendStatus,
} from "./case-details.interface";
import { EnumUserBuddyRoles } from "pages/manage-user-care-buddy/manage-user-care-buddy.interface";

function CaseDetails() {
  const caseDetailsService = useCaseDetailService();

  const {
    caseDetailsModalService,
    crewDetailsModalService,
    data,
    loading,
    setCaseAction,
    remarksFormik,
    caseAction,
    onClickEditCaseDetails,
    onClickEditCrewDetails,
    notificationModalService,
    user,
    bottomRef,
    reSendRemarks,
    submitRemarksFormDebounced,
    submitDeleteRemarks,
    submitDeleteCase,
    submitResolveCase,
    remarksState,
    submitSaveAsDraftRemark,
  } = caseDetailsService;

  const nav = useNavigate();

  const CategoryBadge: React.FC<BadgeProps> = ({ badges, label }) => {
    const getCategoryColor = (bdgs: BadgesType): string => {
      const colors: Record<BadgesType, string> = {
        "access barriers and external factors": "bg-[#E1E8FE] text-[#4A4682]",
        "work and financial stressors": "bg-[#FAE3C7] text-[#C33C17]",
        "substance use and addiction": "bg-[#B8F0FF] text-[#296575]",
        "social and relational factors": "bg-[#EFF7FF] text-[#003367]",
        "psychological and emotional factors": "bg-[#FFF7DC] text-[#6B540B]",
        other: "bg-gray-100 text-gray-800",
        resolved: "bg-[#ddfbe9] text-[#2f6947]",
        unresolved: "bg-[#e0e5ef] text-[#525d73]",
        draft: "bg-[#e0e5ef] text-[#525d73]",
      };

      return colors[bdgs] || colors.other;
    };

    return (
      <div
        className={`h-fit px-1.5 py-[3px] rounded-sm ${getCategoryColor(badges)} flex justify-start items-center gap-2.5`}
      >
        <div className="justify-start text-xs font-normal">{label}</div>
      </div>
    );
  };

  const content = (title: string, subTitle: string) => {
    return (
      <div className="pb-[10px]">
        <div className="title">{title}</div>
        <div className="sub-title">{subTitle ? subTitle : "-"}</div>
      </div>
    );
  };

  // checking time
  const isWithinOneHour = (isoDate: string) => {
    const createdTime = new Date(isoDate).getTime();
    const now = Date.now();

    const ONE_HOUR_MS = 60 * 60 * 1000;

    return now - createdTime <= ONE_HOUR_MS;
  };

  return (
    <div className="container-global content-full-height flex flex-col">
      {loading ? (
        <Spinner
          label="Please Wait..."
          containweClassName="h-full w-full justify-center"
        />
      ) : (
        <>
          <div className="flex flex-grow h-[calc(100%-133px)] w-[calc(100% - 220px)] bg-white">
            <div className="min-w-[240px] mobile:min-w-[50%] gap-[10px] border-r overflow-y-auto">
              <div className="p-[20px] border-b">
                <div className="flex flex-row justify-between">
                  <div>Crew Details</div>
                  {data.case.stageStatus == EnumCaseStatus.DRAFT && (
                    <i
                      className={`ri-edit-line cursor-pointer rounded border border-[#C1C9DA] px-2 py-1`}
                      onClick={() => {
                        onClickEditCrewDetails();
                      }}
                    />
                  )}
                </div>
                {content("Crew ID", data.crew.crewCode.toString())}
                {content("Crew Name", data.crew.crewName)}
                {content("Crew Rank", data.crew.crewRank)}
              </div>
              <div className="p-[20px] border-b">
                <div className="flex flex-row justify-between">
                  <div>Case Details</div>
                  {data.case.stageStatus == EnumCaseStatus.DRAFT && (
                    <i
                      className={`ri-edit-line cursor-pointer rounded border border-[#C1C9DA] px-2 py-1`}
                      onClick={() => {
                        onClickEditCaseDetails();
                      }}
                    />
                  )}
                </div>
                {content("Case ID", data.case.caseCode)}
                {content(
                  "Case Created Date",
                  formatDateTime(data.case.caseCreatedDate),
                )}
                {content("Case Visibility", data.case.caseVisibility)}
                {content("Subject", data.case.subject)}
                {content("Category", data.case.category)}
                {content("Sub Category", data.case.subCategory)}
                {/* <div className="pb-[10px]">
                  <div className="title">Category</div>
                  <div className="sub-title">
                    <CategoryBadge
                      badges={data.case.category?.toLowerCase() as BadgesType}
                      label={data.case.category}
                    />
                  </div>
                </div> */}
                <div className="pb-[10px]">
                  <div className="title">{"Status"}</div>
                  <div className="sub-title">
                    <CategoryBadge
                      badges={
                        data.case.stageStatus?.toLowerCase() as BadgesType
                      }
                      label={data.case.stageStatus}
                    />
                  </div>
                </div>
              </div>
            </div>
            <FormikProvider value={remarksFormik}>
              <div className="min-w-[240px] mobile:min-w-[50%] flex flex-col w-full md:w-[calc(100%-250px)]">
                <div className="h-[60px] p-4 border-b flex justify-between flex-col">
                  <div className="mobile:text-[11px] align-middle flex flex-wrap">
                    Details of Concern
                  </div>
                </div>
                {data.case.stageStatus == EnumCaseStatus.DRAFT ? (
                  <FormTextarea
                    name="remarks"
                    parentDivClassName="h-full w-full"
                    placeholder="Enter remarks here"
                    className="border-none"
                    hideError
                  />
                ) : (
                  <>
                    <div
                      className={`flex space-between h-full overflow-auto min-h-0`}
                    >
                      <div className="p-4 flex flex-col gap-[10px] w-full">
                        {/* Remarks */}
                        {remarksState.map((item, idx) => {
                          const canEdit =
                            isWithinOneHour(item.sentAt) &&
                            data.case.stageStatus ==
                              EnumCaseStatus.UNRESOLVED &&
                            idx !== 0;

                          const isBySystem =
                            item.senderType === EnumCaseSenderType.SYSTEM
                              ? true
                              : false;
                          return (
                            <div
                              className="p-4 w-full rounded flex flex-col gap-2"
                              style={{
                                backgroundColor: `${isBySystem ? "#E0E5EF" : "#EFF7FF"}`,
                              }}
                              key={item.concernId}
                            >
                              <div className="text-size-S leading-none flex items-center justify-between">
                                <div className="flex">
                                  <div className="!font-bold">
                                    {isBySystem
                                      ? "System (automatic message)"
                                      : item.senderName}
                                  </div>
                                  <div className="!font-normal text-size-XS text-[#8D99A5] pl-2">
                                    {formatDateTime(item.sentAt)}
                                  </div>
                                </div>

                                {item.status ===
                                EnumRemarksSendStatus.FAILED ? (
                                  <i className="ri-error-warning-fill text-[#D45C5E] text-size-L"></i>
                                ) : (
                                  <></>
                                )}
                              </div>
                              <p className="">{item.remarks}</p>
                              {item.senderName.toLowerCase() !== "system" && (
                                <div className="flex flex-row gap-[10px] text-size-S text-[#909BAF]">
                                  {canEdit &&
                                    user?.role ===
                                      EnumUserBuddyRoles.CARE_BUDDY && (
                                      <>
                                        {/* resend remarks action */}
                                        {item.status ===
                                          EnumRemarksSendStatus.FAILED && (
                                          <p
                                            onClick={() => {
                                              reSendRemarks(item.concernId);
                                            }}
                                            className="cursor-pointer"
                                          >
                                            Resend
                                          </p>
                                        )}
                                        <p
                                          onClick={() => {
                                            // set action remarks to update
                                            if (
                                              item.status ===
                                              EnumRemarksSendStatus.FAILED
                                            )
                                              setCaseAction(
                                                EnumCaseActions.RESEND_REMARKS,
                                              );
                                            else
                                              setCaseAction(
                                                EnumCaseActions.UPDATE_REMARKS,
                                              );

                                            // set form remarks
                                            remarksFormik.setFieldValue(
                                              "remarks",
                                              item.remarks,
                                            );
                                            remarksFormik.setFieldValue(
                                              "remarksId",
                                              item.concernId,
                                            );
                                          }}
                                          className="cursor-pointer"
                                        >
                                          Edit
                                        </p>
                                        {/* <p
                                          onClick={() => {
                                            setCaseAction(
                                              EnumCaseActions.DELETE_REMARKS,
                                            );

                                            remarksFormik.setFieldValue(
                                              "remarksId",
                                              item.concernId,
                                            );
                                            notificationModalService.openModalHandling();
                                          }}
                                          className="cursor-pointer text-[#8E4A32]"
                                        >
                                          Delete
                                        </p> */}
                                      </>
                                    )}
                                </div>
                              )}
                            </div>
                          );
                        })}

                        {/* ✅ bottom anchor */}
                        <div ref={bottomRef} />
                      </div>
                    </div>

                    {!data.case.isResolved &&
                      user?.role === EnumUserBuddyRoles.CARE_BUDDY && (
                        <div
                          className={`self-end w-full p-4 flex flex-row gap-2 border-t`}
                        >
                          <FormTextarea
                            name="remarks"
                            parentDivClassName="w-full h-[100px]"
                            placeholder="Enter remarks here"
                            hideError
                          />
                          <Button
                            onClick={async () => {
                              if (
                                caseAction !== EnumCaseActions.UPDATE_REMARKS &&
                                caseAction !== EnumCaseActions.RESEND_REMARKS
                              ) {
                                // set remarks action to add
                                await setCaseAction(
                                  EnumCaseActions.ADD_REMARKS,
                                );
                              }
                              // await remarksFormik.setValues({
                              //   ...remarksFormik.values,
                              //   caseAction: EnumCaseActions.ADD_REMARKS,
                              // });

                              // sumbit form
                              submitRemarksFormDebounced({});
                            }}
                            label={`${caseAction === EnumCaseActions.UPDATE_REMARKS || caseAction === EnumCaseActions.RESEND_REMARKS ? "Update Remarks" : "Add Remarks"}`}
                            className="self-end w-[140px]"
                            variant="yansen-primary"
                          />
                        </div>
                      )}
                  </>
                )}
              </div>
            </FormikProvider>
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
              {data.case.stageStatus === EnumCaseStatus.DRAFT && (
                <Button
                  label="Delete Record"
                  onClick={() => {
                    setCaseAction(EnumCaseActions.DELETE_CASE);
                    notificationModalService.openModalHandling();
                  }}
                  variant="red"
                />
              )}
            </div>
            <div className={`flex flex-row gap-2`}>
              {data.case.stageStatus === EnumCaseStatus.DRAFT && (
                <Button
                  variant="yansen-secondary"
                  label="Save as Draft"
                  onClick={() => {
                    submitSaveAsDraftRemark();
                  }}
                />
              )}
              {!data.case.isResolved &&
                user?.role === EnumUserBuddyRoles.CARE_BUDDY && (
                  <Button
                    label={
                      data.case.stageStatus === EnumCaseStatus.DRAFT
                        ? "Submit"
                        : EnumCaseActions.RESOLVE_CASE
                    }
                    onClick={() => {
                      if (data.case.stageStatus === EnumCaseStatus.DRAFT) {
                        setCaseAction(EnumCaseActions.SUBMIT_CASE);
                      } else {
                        setCaseAction(EnumCaseActions.RESOLVE_CASE);
                      }
                      notificationModalService.openModalHandling();
                    }}
                    variant="yansen-primary"
                    isDisabled={false}
                  />
                )}
            </div>
          </div>
        </>
      )}

      {/* modal crew details */}
      <AssessmentFormModal2
        modalService={crewDetailsModalService}
        form={<CrewDetailsForm caseDetailsService={caseDetailsService} />}
        title={"Crew Details"}
      />

      {/* modal case details */}
      <AssessmentFormModal2
        modalService={caseDetailsModalService}
        form={<CaseDetailsForm caseDetailsService={caseDetailsService} />}
        title={"Case Details"}
      />

      {/* notification modal */}
      <AssessmentFormModal2
        modalService={notificationModalService}
        form={
          <Notification
            modalService={notificationModalService}
            submit={() => {
              switch (caseAction) {
                case EnumCaseActions.SUBMIT_CASE:
                  submitRemarksFormDebounced({}, true); // not set debounce
                  break;
                case EnumCaseActions.DELETE_CASE:
                  submitDeleteCase();
                  break;
                case EnumCaseActions.DELETE_REMARKS:
                  submitDeleteRemarks(remarksFormik.values.remarksId);
                  break;
                case EnumCaseActions.RESOLVE_CASE:
                  submitResolveCase();
                  break;
              }
            }}
            isLoading={false}
          />
        }
        title={caseAction ?? ""}
      />
    </div>
  );
}

export default CaseDetails;
