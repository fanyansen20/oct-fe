import { FormikProps, useFormik } from "formik";
import { useNewUserCrewBuddyValidation } from "form-validation/new-user-crew-buddy.validation";
import useDropdown from "common/dropdown/dropdown.service";
import { useDispatch, useSelector } from "react-redux";
import { filterCrewDropdownSelector } from "pages/admin-coaching-tracker/admin-coaching-tracker.slice";
import {
  fetchBuddyName,
  fetchCourse,
  fetchRank,
  fetchTrainingCenter,
  fetchVessel,
} from "repository/dropdown.repository";
import { IDropdownItem, useModal } from "loglines-component";
import Notification from "./content/notification.component";
import AssessmentFormModal2 from "components/assessment-modal-2.component";
import { useEffect, useState } from "react";
import { getAttendance } from "repository/attendance.repository";
import { attendanceDataSelector, attendanceHeaderSelector, attendanceMetaSelector, setAttendanceList } from "./attendance.slice";
import { authRoleSelector } from "pages/login/login.slice";

export const useAttendanceService = () => {
  const dropdownService = useDropdown();
  const filterCrewDropdown = useSelector(filterCrewDropdownSelector);
  const notificatonService = useModal();
  const dispatch = useDispatch();

  // STATE
  const [loading, setLoading] = useState(false);

  // SELECTOR
  const fetchParam = useSelector(attendanceDataSelector);
  const attendanceData = useSelector(attendanceDataSelector);
  const attendanceMeta = useSelector(attendanceMetaSelector);
  const attendanceHeader = useSelector(attendanceHeaderSelector);
  const userRole = useSelector(authRoleSelector);

  const newUserCrewBuddyValidation = useNewUserCrewBuddyValidation();
  const filterFormik: FormikProps<any> = useFormik<any>({
    validationSchema: newUserCrewBuddyValidation.formNewUserCrewBuddySchema,
    initialValues: newUserCrewBuddyValidation.initialNewUserCrewBuddy,
    enableReinitialize: true,
    onSubmit: (values) => {
      //submit({ data: values });
    },
  });

  const loadOptionDropdownAsyncFilter = async (
    filterType: string,
    inputValue?: string,
  ) => {
    switch (filterType) {
      case "crewName": {
        // Debounce: wait 300ms before fetching
        await new Promise((resolve) => setTimeout(resolve, 300));
        let options =
          await dropdownService.getCrewNameWithoutSaveRedux(inputValue);
        return options;
      }
      case "crewRank": {
        const response = await fetchRank(inputValue);
        if (!response?.isSuccess) return [];
        const dropdown: IDropdownItem<any>[] = response.data.map((d: any) => {
          return {
            label: d.label,
            value: d.value,
          };
        });
        return dropdown;
      }
      case "courseName": {
        const response = await fetchCourse(inputValue);
        if (!response?.isSuccess) return [];
        const dropdown: IDropdownItem<any>[] = response.data.map((d: any) => {
          return {
            label: d.label,
            value: d.value,
            additionalData: { courseCode: d.additionalData.courseCode },
          };
        });
        return dropdown;
      }
      case "trainingCenter": {
        const response = await fetchTrainingCenter(inputValue);
        if (!response?.isSuccess) return [];
        const dropdown: IDropdownItem<any>[] = response.data.map((d: any) => {
          return {
            label: d.label,
            value: d.value,
            additionalData: d.additionalData,
          };
        });
        return dropdown;
      }
      case "vesselName": {
        const response = await fetchVessel(inputValue);
        if (!response?.isSuccess) return [];
        const dropdown: IDropdownItem<any>[] = response.data.map((d: any) => {
          return {
            label: d.label,
            value: d.value,
          };
        });
        return dropdown;
      }
      case "buddyName": {
        const response = await fetchBuddyName(inputValue);
        if (!response?.isSuccess) return [];
        const dropdown: IDropdownItem<any>[] = response.data.map((d: any) => {
          return {
            label: d.label,
            value: d.value,
          };
        });
        return dropdown;
      }
    }
  };

  const loadData = async (parameters: any) => {
    const { recountingData, ...params } = parameters;
    try {
      setLoading(true);
      const response = await getAttendance(params, true);
      
      const newData = response?.data.items as any;
      const newMeta = response?.meta as any;
      const header = { totalCount: response?.data.totalCount, vesselName: response?.data.vesselName}
      if (!response) {
        setLoading(false);
        dispatch(
          setAttendanceList({
            data: [] as any,
            meta: {
              page: 0,
              size: 0,
              total_data: 0,
              data_count: 0,
              total_page: 0,
              is_first: false,
              is_last: false,
              start: 0,
              end: 0,
            },
            header: {
              totalCount: 0,
              vesselName: "",
            }
          }),
        );
        return;
      }
      dispatch(
        setAttendanceList({
          data: newData,
          meta: newMeta,
          header: header,
        }),
      );
      setLoading(false);
    } catch (e) {
      setLoading(false);
      const errorMessage = typeof e !== "string" ? "Something wrong" : e;
      console.error(errorMessage);
    }
  };

  const notificatonModal = (
    <AssessmentFormModal2
      modalService={notificatonService}
      form={
        <Notification
          modalService={notificatonService}
          submit={undefined}
          isLoading={false}
        />
      }
      title={"Crew Check In"}
    />
  );

  const handlePagination = (values: number) => {
    loadData({
      ...fetchParam,
      pageIndex: values,
      pageSize: 20,
    });
  };

  useEffect(() => {
    loadData({
      ...fetchParam,
      pageIndex: 1,
      pageSize: 20,
      role: "assessor",
    });
  }, []);

  return {
    filterFormik,
    dropdownService,
    filterCrewDropdown,
    notificatonModal,
    notificatonService,
    attendanceData,
    attendanceHeader,
    attendanceMeta,
    userRole,
    loadOptionDropdownAsyncFilter,
    handlePagination,
  };
};
