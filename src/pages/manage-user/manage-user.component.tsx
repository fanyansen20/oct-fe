import {
  Button,
  ButtonPopup,
  ITableColumn,
  RowOptionOverlay,
  Table,
  TabMaster,
} from "loglines-component";
import { adminHeader, assessorHeader } from "./manage-user.static";
import "./manage-user.style.css";
import useManageUser from "./manage-user.service";
import { IManageUser } from "repository/interface/manage-user.interface";
import { useState } from "react";
import { setFetchParam } from "./manage-user.slice";
import { IFetchParams } from "common/common.interface";

function ManageUser() {
  const {
    data,
    meta,
    HeaderStatusDataAdmin,
    HeaderStatusDataTraining,
    status,
    userAuth,
    params,
    isLoading,
    setStatus,
    dispatch,
    setupAdminModal,
    setupAdminModalService,
    setupAssessorModal,
    setupAssessorModalService,
    editAdminModal,
    editAdminModalService,
    editAssessorModal,
    editAssessorModalService,
    formEditAssessor,
    formEditAdmin,
    resetPasswordModal,
    resetPasswordModalService,
    setStatusModal,
    setStatusModalService,
    formSetStatus,
    formResetPassword,
    formSetupAssessor,
    handlePagination,
    userData,
  } = useManageUser();

  const [isOpen, setIsOpen] = useState(false);

  const rowOptionComponent = (rowData: any, closeHandling: () => void) => (
    <div>
      <Button
        onClick={async () => {
          setIsOpen(false);
          dispatch(setFetchParam({ ...params, crewId: rowData.userId }));
          if (rowData.role === "assessor") {
            formEditAssessor.setValues({
              crewCode: rowData.crewCode ?? "",
              name: rowData.name ?? "",
              email: rowData.email ?? "",
            });
            editAssessorModalService.openModalHandling();
          } else {
            formEditAdmin.setValues({
              role: rowData.role ?? "",
              name: rowData.name ?? "",
              email: rowData.email ?? "",
            });
            editAdminModalService.openModalHandling();
          }
        }}
        className="!w-full border-none text-left themes-text-gray-v6"
        variant={"default"}
        label="Edit User Details"
      />

      <Button
        onClick={() => {
          setIsOpen(false);
          dispatch(setFetchParam({ ...params, crewId: rowData.userId }));
          formResetPassword.resetForm();
          resetPasswordModalService.openModalHandling();
        }}
        className={`${userData?.role === "primary_admin" && userData.name === rowData.name && "hidden"} !w-full border-none text-left themes-text-gray-v6`}
        variant={"default"}
        label="Reset Password"
      />
      <Button
        onClick={() => {
          setIsOpen(false);
          dispatch(setFetchParam({ ...params, crewId: rowData.userId }));
          formSetStatus.setFieldValue("isActive", rowData.isActive);
          setStatusModalService.openModalHandling();
        }}
        className={`${status?.value === "assessor" && "hidden"} ${userData?.role === "primary_admin" && userData.name === rowData.name && "hidden"} !w-full border-none text-left themes-text-gray-v6`}
        variant={"default"}
        label={`${rowData.isActive ? "Suspend User" : "Unsuspend User"}`}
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
    customBuild: (_, rowData) => {
      return (
        <RowOptionOverlay
          data={rowData}
          rowOptionComponent={rowOptionComponent}
          className="!h-fit inline overlay-custom"
        />
      );
    },
  };

  const customAreaOfWeaknessHeader =
    status?.value === "assessor" ? assessorHeader : adminHeader;
  const getTableHeader = () => customAreaOfWeaknessHeader;

  return (
    <div className="container-global content-full-height flex flex-col">
      <div className="flex flex-col w-full min-h-0 max-h-full h-full">
        <TabMaster
          useSearch={true}
          items={
            userAuth === "training_admin"
              ? HeaderStatusDataTraining
              : HeaderStatusDataAdmin
          }
          onChange={(item) => {
            setStatus(item);
            dispatch(
              setFetchParam({
                ...params,
                isAdminTab:
                  userAuth === "primary_admin"
                    ? item.value === "admin"
                      ? true
                      : false
                    : false,
                pageIndex: 1,
                search: undefined,
              }),
            );
          }}
          placeHolderSearch="Enter Min 3 Character"
          tabFilter={status}
          tabClassname="pt-2"
          actionButton2={{
            label: "Create User",
            onClick: () => {
              setIsOpen(!isOpen);
            },
            className: "w-[150px]",
            variant: "yansen-primary",
            OverlayComponent: (
              <div
                className={`${
                  isOpen ? "block" : "hidden"
                } absolute right-3 mt-2 w-40 h-fit bg-white z-10 shadow-md inset-shadow-md rounded`}
              >
                <div className="p-0 flex flex-col rounded-sm">
                  <Button
                    onClick={() => {
                      setupAdminModalService.openModalHandling();
                      setIsOpen(false);
                    }}
                    className={`${userAuth === "training_admin" && "hidden"} !w-full border-none justify-start text-sm text-[#525d73] hover:bg-[#eff7ff] hover:text-[#2766a5] rounded-none`}
                    variant="default"
                    label="Admin"
                  />
                  <Button
                    onClick={() => {
                      formSetupAssessor.resetForm();
                      setupAssessorModalService.openModalHandling();
                      setIsOpen(false);
                    }}
                    className="!w-full border-none justify-start text-sm text-[#525d73] hover:bg-[#eff7ff] hover:text-[#2766a5] rounded-none"
                    variant="default"
                    label="Assessor"
                  />
                </div>
              </div>
            ),
          }}
          onSearchSubmit={(search) => {
            const fParams: IFetchParams = {
              ...params,
              recountingData: true,
              size: 20,
              page: 1,
              search: search,
            };
            dispatch(setFetchParam(fParams));
          }}
          containerSearchClassName="lg:w-[180px] !w-[50px] gap-2"
        />
        <Table<IManageUser>
          data={data}
          headers={getTableHeader()}
          loading={isLoading ?? true}
          moduleTitle={""}
          meta3={meta}
          classNameRowOptionOverlay="overlay-custom"
          className="bg-[#F2EEEB] flex flex-grow min-h-0 max-h-full"
          isPrefixOptionComponent={true}
          useFooter={false}
          rowOptionComponent={rowOptionComponent}
          previousHandling={(values) => handlePagination(values)}
          nextHandling={(values) => handlePagination(values)}
        />
      </div>
      {/* MODAL */}
      {setupAdminModal}
      {setupAssessorModal}
      {editAdminModal}
      {editAssessorModal}
      {resetPasswordModal}
      {setStatusModal}
    </div>
  );
}

export default ManageUser;
