const apiVersion = "v1/";
const apiVersion2 = "v2/";
export const octEndpoints = {
  authValidation: apiVersion2 + "auth/login",
  coaching: {
    summary: "coaching/summary",
    detail: "coaching",
    courseDropdown: "course/course-name-dropdown",
    trainingDropdown: "training-center/training-center-name-dropdown",
    vesselDropdown: "vessel/vessel-name-dropdown",
    rankDropdown: "rank/rank-name-dropdown",
    buddyName: "user-buddy/buddy-name-dropdown",
  },
  crew: {
    crewDropdown: "crew/crew-name-dropdown",
  },
  auth: {
    login: "auth/login",
    refreshToken: "auth/refresh-token",
    logout: "auth/logout",
    loginByAdmin: "auth/login-by-admin",
    loginByAssessor: "auth/login-by-assessor",
    forgotPassword: "auth/forgot-password",
    resetPassword: "user/reset-password",
    setupPassword: "auth/setup-password-first-login",
    setupAccount: "user/setup-account",
  },
  userManagement: {
    user: "user",
    permission: apiVersion2 + "user-management/permission",
    role: apiVersion2 + "user-management/role",
  },
  userBuddy: {
    user: "user-buddy",
  },
  attendance: {
    attendanceCheck: 'attendance-check',
  },
  case: {
    case: "consultation-case",
    crewDropdown: "consultation-case-dropdown/crew-dropdown",
    categoryDropdown: "consultation-case-dropdown/categories-dropdown",
    export_case_to_excel: "consultation-case/export-to-excel",
    buddyCrewDropdown: "consultation-case-dropdown/buddy-crew-dropdown",
  },
};
