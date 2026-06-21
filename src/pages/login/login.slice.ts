import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { AxiosError } from "axios";
import { IResponseData } from "common/common.interface";
import { parseExpTokenToLocaleStringDate } from "common/common.service";
import { Toast } from "loglines-component";
import {
  forgotPassword,
  loginByAccessorPost,
  loginByAdminPost,
  logOut,
  refreshToken,
  resetPassword,
  setupAccount,
  setupPasswordAdmin,
} from "repository/auth.repository";
import { IAuth, IUserAuth } from "repository/interface/auth.interface";
import { RootState, store } from "store";

export const initialState: IAuth = {
  data: {
    email: "",
    organizationId: "",
    accessToken: "",
    organizationName: "",
    role: "",
    name: "",
    id: "",
  },
  message: "",
  success: false,
  status: "idle",
};

const loginSlice = createSlice({
  name: "login",
  initialState,
  reducers: {
    setLoginData(state, action: PayloadAction<IAuth>) {
      return {
        ...state,
        ...action.payload,
      };
    },
    logoutAction(state) {
      const { rememberMe } = state;
      return { ...initialState, rememberMe };
    },
    sessionExpired(state) {
      const { rememberMe } = state;
      return {
        ...initialState,
        rememberMe,
        isTokenExpired: true,
      };
    },
    sessionNotExpired(state) {
      return {
        ...state,
        isTokenExpired: false,
      };
    },
    setRememberMe(
      state,
      action: PayloadAction<{ email: string; password: string } | undefined>
    ) {
      return {
        ...state,
        rememberMe: action.payload,
      };
    },
  },
  extraReducers: (builder) => {
    builder
      // Login By Admin Async Thunk Call API
      .addCase(loginByAdminPost.pending, (state) => {
        state.status = "loading";
        state.error = undefined;
      })
      .addCase(
        loginByAdminPost.fulfilled,
        (state, action: PayloadAction<IUserAuth>) => {
          state.status = "succeeded";
          state.data = action.payload;

          if (action.payload?.accessToken) {
            state.accessTokenExpiredAt = parseExpTokenToLocaleStringDate(
              action.payload?.accessToken
            );

            // Fix: Check if role is one of the specified values
            const coachingTrackerUser = ['training_admin', 'assessor', 'primary_admin'];
            const redirectPath = coachingTrackerUser.includes(action.payload.role)
              ? "/#/coaching-tracker"
              : "/#/case";

            window.location.href = redirectPath;
          }

          if (action.payload?.setupToken) {
            window.location.href = "/#/setup-account-admin";
          }
        }
      )
      .addCase(
        loginByAdminPost.rejected,
        (state, action: PayloadAction<unknown>) => {
          const actionPayload = action?.payload as AxiosError;
          state.status = "failed";
          state.error =
            (actionPayload?.response?.data as { message?: string })?.message ||
            actionPayload?.message;
        }
      )

      // Setup Password Admin Async Thunk Call API
      .addCase(setupPasswordAdmin.pending, (state) => {
        state.status = "loading";
        state.error = undefined;
      })
      .addCase(
        setupPasswordAdmin.fulfilled,
        (state, action: PayloadAction<IUserAuth>) => {
          state.status = "succeeded";
          state.data = action.payload;

          if (action.payload?.accessToken) {
            state.accessTokenExpiredAt = parseExpTokenToLocaleStringDate(
              action.payload?.accessToken
            );
            if (action.payload.role === 'assessor') {
              window.location.href = "/#/assessor-coaching-tracker";
            } else if (action.payload.role === 'primary_admin_buddy') {
              window.location.href = "/#/care-buddy-manage-user";
            }
            else {
              window.location.href = "/#/coaching-tracker";
            }

          }
        }
      )
      .addCase(
        setupPasswordAdmin.rejected,
        (state, action: PayloadAction<unknown>) => {
          const actionPayload = action?.payload as AxiosError;
          state.status = "failed";
          state.error =
            (actionPayload?.response?.data as { message?: string })?.message ||
            actionPayload?.message;
        }
      )

      // Login By Accessor Async Thunk Call API
      .addCase(loginByAccessorPost.pending, (state) => {
        state.status = "loading";
        state.error = undefined;
      })
      .addCase(
        loginByAccessorPost.fulfilled,
        (state, action: PayloadAction<IUserAuth>) => {
          state.status = "succeeded";
          state.data = action.payload;

          if (action.payload.status === 'setup_required') {
            if (action.payload?.setupToken) {
              state.accessTokenExpiredAt = parseExpTokenToLocaleStringDate(
                action.payload?.setupToken ?? ''
              );
            }

            window.location.href = "/#/setup-account-admin";
          } else {
            state.accessTokenExpiredAt = parseExpTokenToLocaleStringDate(
              action.payload?.accessToken ?? ''
            );

            window.location.href = "/#/assessor-coaching-tracker";
          }
        }
      )
      .addCase(
        loginByAccessorPost.rejected,
        (state, action: PayloadAction<unknown>) => {
          const actionPayload = action?.payload as AxiosError;
          state.status = "failed";
          state.error =
            (actionPayload?.response?.data as { message?: string })?.message ||
            actionPayload?.message;
        }
      )

      // Setup Assessor Account Async Thunk Call API
      .addCase(setupAccount.pending, (state) => {
        state.status = "loading";
        state.error = undefined;
      })
      .addCase(setupAccount.fulfilled, (state) => {
        state.status = "succeeded";
        window.location.href = "/#/login";
        Toast({
          header: "Success",
          type: "success",
          message: "You have successfully set up your account.",
        });
      })
      .addCase(
        setupAccount.rejected,
        (state, action: PayloadAction<unknown>) => {
          const actionPayload = action?.payload as AxiosError;
          state.status = "failed";
          state.error =
            (actionPayload?.response?.data as { message?: string })?.message ||
            actionPayload?.message;
          state.statusCode =
            actionPayload?.response?.status || actionPayload?.status;
        }
      )

      // Forgot Password Async Thunk Call API
      .addCase(forgotPassword.pending, (state) => {
        state.status = "loading";
        state.error = undefined;
      })
      .addCase(
        forgotPassword.fulfilled,
        (state, action: PayloadAction<IResponseData<string>>) => {
          state.status = "succeeded";
          state.message = action.payload.message as string;
        }
      )
      .addCase(
        forgotPassword.rejected,
        (state, action: PayloadAction<unknown>) => {
          const actionPayload = action?.payload as AxiosError;
          state.status = "failed";
          state.error =
            (actionPayload?.response?.data as { message?: string })?.message ||
            actionPayload?.message;
        }
      )

      // Reset Password Async Thunk Call API
      .addCase(resetPassword.pending, (state) => {
        state.status = "loading";
        state.error = undefined;
      })
      .addCase(resetPassword.fulfilled, (state) => {
        state.status = "succeeded";

        window.location.href = "/#/login";
      })
      .addCase(
        resetPassword.rejected,
        (state, action: PayloadAction<unknown>) => {
          const actionPayload = action?.payload as AxiosError;
          state.status = "failed";
          state.error =
            (actionPayload?.response?.data as { message?: string })?.message ||
            actionPayload?.message;
        }
      )

      // Refresh Token Async Thunk Call API
      .addCase(refreshToken.pending, (state) => {
        state.status = "loading";
        state.error = undefined;
      })
      .addCase(refreshToken.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.data = action.payload;
      })
      .addCase(
        refreshToken.rejected,
        (state, action: PayloadAction<unknown>) => {
          const actionPayload = action?.payload as AxiosError;
          state.status = "failed";
          state.error =
            (actionPayload?.response?.data as { message?: string })?.message ||
            actionPayload?.message;
        }
      )

      // Logout Async Thunk Call API
      .addCase(logOut.pending, (state) => {
        state.status = "loading";
        state.error = undefined;
      })
      .addCase(logOut.fulfilled, (state) => {
        state.status = "succeeded";
      })
      .addCase(logOut.rejected, (state, action: PayloadAction<unknown>) => {
        const actionPayload = action?.payload as AxiosError;
        state.status = "failed";
        state.error =
          (actionPayload?.response?.data as { message?: string })?.message ||
          actionPayload?.message;
      });
  },
});

export const {
  setLoginData,
  logoutAction,
  sessionExpired,
  setRememberMe,
  sessionNotExpired,
} = loginSlice.actions;

export const removeSession = () => {
  store.dispatch(logoutAction());
};
export const sessionTimeOut = () => {
  store.dispatch(sessionExpired());
};
export const authAccessSelector = (state: RootState) => state.login;
export const authAccessUserSelector = (state: RootState) => state.login.data;
export const authRoleSelector = (state: RootState) => {
  if (!state.login.data) return;
  if (!state.login.data?.role) return;
  return state.login.data?.role;
};

export default loginSlice.reducer;
