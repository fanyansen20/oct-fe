import { configureStore } from "@reduxjs/toolkit";
import { AnyAction, combineReducers, Store } from "redux";
import { persistReducer } from "redux-persist";
import { persistStore } from "redux-persist";
import thunk, { ThunkDispatch } from "redux-thunk";
import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";
import storage from "redux-persist/lib/storage";
import commonReducer from "common/common.slice";
import configReducer from "../config/config.slice";
import loginReducer, {
  initialState as initialStateLogin,
} from "../pages/login/login.slice";
import layoutReducer from "../layout/layout.slice";
import adminCTReducer, {
  initialState as initialStateCTAdmin,
} from "../pages/admin-coaching-tracker/admin-coaching-tracker.slice";
import assessorCTReducer, {
  initialState as initialStateCTAssessor,
} from "../pages/assessor-coaching-tracker/assessor-coaching-tracker.slice";
import coachingReportReducer, {
  initialState as initialStateCoachingReport,
} from "../pages/coaching-report/coaching-report.slice";
import userReducer, {
  initialState as initialStateUser,
} from "../pages/manage-user/manage-user.slice";

import userBuddyReducer, {
  initialState as initialStateUserBuddy,
} from "../pages/manage-user-care-buddy/manage-user-care-buddy.slice";
import dropdownReducer from "common/dropdown/dropdown.slice";
import caseReducer, {
  initialState as initialStateCase,
} from "pages/case/case.slice";
import attendanceReducer, {
  initialState as initialStateAttendance,
} from "pages/attendance/attendance.slice";

const appReducer = combineReducers({
  // common
  common: commonReducer,
  login: loginReducer,
  config: configReducer,
  layout: layoutReducer,
  dropdown: dropdownReducer,

  adminCT: adminCTReducer,
  assessorCT: assessorCTReducer,
  coachingReport: coachingReportReducer,
  user: userReducer,

  userBuddy: userBuddyReducer,

  // case
  case: caseReducer,
  attendance: attendanceReducer,
});

export const rootReducer = (
  state: ReturnType<typeof appReducer> | undefined,
  action: AnyAction,
): ReturnType<typeof appReducer> => {
  if (action.type === "RESET_STORE") {
    if (state) {
      state = {
        ...state,
        login: initialStateLogin,
        adminCT: initialStateCTAdmin,
        assessorCT: initialStateCTAssessor,
        coachingReport: initialStateCoachingReport,
        user: initialStateUser,

        userBuddy: initialStateUserBuddy,

        // case
        case: initialStateCase,
        attendance: initialStateAttendance,
      };
    }
  }
  return appReducer(state, action);
};
const key = "logisticaldatastore";

const persistConfig = {
  key,
  storage,
  whitelist: ["config", "login", "common"],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

const devTools = process.env.NODE_ENV !== "production";
export const store = configureStore({
  reducer: persistedReducer,
  devTools,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoreActions: true,
      },
    }).concat(thunk),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppThunkDispatch = ThunkDispatch<RootState, unknown, AnyAction>;
export type AppStore = Omit<Store<RootState, AnyAction>, "dispatch"> & {
  dispatch: AppThunkDispatch;
};

export type AppDispatch = ThunkDispatch<string, any, AnyAction>;

// Create the typed versions of the useDispatch and useSelector Hooks
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

// reset store
export const resetStore = () => store.dispatch({ type: "RESET_STORE" });
