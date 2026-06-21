import { Button, Table, TabMaster } from "loglines-component";
import { useState } from "react";
import { useCareBuddyManageUserService } from "./manage-user-care-buddy.service";
import { setFetchParam } from "pages/manage-user-care-buddy/manage-user-care-buddy.slice";
import {
  careBuddyAdminHeader,
  careBuddyHeader,
} from "./manage-user-care-buddy.static";
import { useSelector } from "react-redux";
import { authRoleSelector } from "pages/login/login.slice";

function ManageUserCareBuddy() {
  const {
    data,
    meta,
    isLoading,
    dispatch,
    dataHeader,
    dataDetailUser,
    params,
    userRole,

    createAdminModal,
    createCrewModal,
    createAdminModalService,
    createCrewModalService,
    editUserModal,
    editCrewModalService,
    resetPasswordModal,
    resetPasswordModalService,
    setStatusUserModal,
    setStatusUserModalService,
    editAdminModal,
    editAdminModalService,
    HeaderStatusData,
    statusUser,
    setStatusUser,
    loadDataDetail,
    formik,
    formikUser,
    header,
    setHeader,
  } = useCareBuddyManageUserService();

  const [isOpen, setIsOpen] = useState(false);

  const rowOptionComponent = (rowData: any, closeHandling: () => void) => (
    <div onClick={async () => await loadDataDetail(rowData.userId)}>
      <Button
        onClick={async () => {
          setIsOpen(false);
          const newValues = {
            crewId: rowData.crewCode,
            crewName: rowData.name,
            email: rowData.email,
            role: rowData.role,
          };

          formikUser.setValues(newValues);
          dispatch(setFetchParam({ ...params, crewId: rowData.userId }));

          if (
            rowData.role === "primary_admin_buddy" ||
            rowData.role === "admin_buddy"
          ) {
            editAdminModalService.openModalHandling();
          } else {
            editCrewModalService.openModalHandling();
          }
        }}
        className="!w-full border-none text-left themes-text-gray-v6"
        variant={"default"}
        label="Edit User Details"
      />
      <Button
        onClick={() => {
          setIsOpen(false);
          resetPasswordModalService.openModalHandling();
        }}
        className={`!w-full border-none text-left themes-text-gray-v6`}
        variant={"default"}
        label="Reset Password"
      />
      <Button
        onClick={() => {
          setStatusUser(
            rowData.isActive === true ? "Suspend User" : "Activate User",
          );
          setIsOpen(false);
          setStatusUserModalService.openModalHandling();
        }}
        className={`!w-full border-none text-left themes-text-gray-v6`}
        variant={"default"}
        label={`${rowData.isActive === true ? "Suspend User" : "Activate User"}`}
      />
    </div>
  );

  return (
    <div className="container-global content-full-height flex flex-col">
      <div className="flex flex-col w-full min-h-0 max-h-full h-full">
        <TabMaster
          useSearch={true}
          items={
            userRole === "admin_buddy"
              ? HeaderStatusData.filter((item) => item.value === "crew")
              : HeaderStatusData
          }
          onChange={(item) => {
            dispatch(
              setFetchParam({
                ...params,
                isAdminTab: item.value === "admin" ? true : false,
              }),
            );
            setHeader(
              item.value === "admin" ? careBuddyAdminHeader : careBuddyHeader,
            );
          }}
          containerSearchClassName="lg:w-[180px] !w-[50px] gap-2"
          placeHolderSearch="Enter Min 3 Character"
          tabClassname="pt-2 gap-2"
          actionButton2={{
            label: "Create User",
            onClick: () => {
              setIsOpen(!isOpen);
              formikUser.resetForm();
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
                  {userRole === "primary_admin_buddy" && (
                    <Button
                      onClick={() => {
                        setIsOpen(false);
                        createAdminModalService.openModalHandling();
                      }}
                      className={`!w-full border-none justify-start text-sm text-[#525d73] hover:bg-[#eff7ff] hover:text-[#2766a5] rounded-none`}
                      variant="default"
                      label="Care Buddy Admin"
                    />
                  )}
                  <Button
                    onClick={() => {
                      setIsOpen(false);
                      createCrewModalService.openModalHandling();
                    }}
                    className="!w-full border-none justify-start text-sm text-[#525d73] hover:bg-[#eff7ff] hover:text-[#2766a5] rounded-none"
                    variant="default"
                    label="Care Buddy"
                  />
                </div>
              </div>
            ),
          }}
          onSearchSubmit={(search) => {
            dispatch(setFetchParam({ ...params, search: search }));
          }}
        />
        <Table<any>
          data={data}
          headers={header}
          loading={isLoading}
          moduleTitle={""}
          meta3={meta}
          classNameRowOptionOverlay="overlay-custom"
          className="bg-[#F2EEEB] flex flex-grow min-h-0 max-h-full"
          isPrefixOptionComponent={true}
          useFooter={false}
          rowOptionComponent={rowOptionComponent}
          // previousHandling={(values) => handlePagination(values)}
          // nextHandling={(values) => handlePagination(values)}
        />
      </div>
      {createAdminModal}
      {createCrewModal}
      {editUserModal}
      {editAdminModal}
      {resetPasswordModal}
      {setStatusUserModal}
    </div>
  );
}

export default ManageUserCareBuddy;
