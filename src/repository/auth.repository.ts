import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  IUserAuth,
  ILoginAdminParams,
  ISetupPassword,
  ILoginAccessorParams,
  ISetupAssessor,
} from "./interface/auth.interface";
import { post } from "common/common.service";
import { octEndpoints } from "endpoints/oct.endpoint";
import { IResponseData } from "common/common.interface";

export const loginByAdminPost = createAsyncThunk<IUserAuth, ILoginAdminParams>(
  "auth/loginByAdmin",
  async (payload, thunkApi) => {
    try {
      const response = await post<IResponseData<IUserAuth>, ILoginAdminParams>({
        endpoint: octEndpoints.auth.login,
        payload,
        withCredentials: true, // Ensure cookies are sent or received with the request or response
      });
      return response.data;
    } catch (error) {
      console.error(error);
      return thunkApi.rejectWithValue(error);
    }
  }
);

export const loginByAccessorPost = createAsyncThunk<
  IUserAuth,
  ILoginAccessorParams
>("auth/loginByAssessor", async (payload, thunkApi) => {
  try {
    const response = await post<IResponseData<IUserAuth>, ILoginAccessorParams>(
      {
        endpoint: octEndpoints.auth.loginByAssessor,
        payload,
        withCredentials: true, // Ensure cookies are sent or received with the request or response
      }
    );
    return response.data;
  } catch (error) {
    console.error(error);
    return thunkApi.rejectWithValue(error);
  }
});

export const setupAccount = createAsyncThunk<string, ISetupAssessor>(
  "auth/setupAccount",
  async (payload, thunkApi) => {
    try {
      const response = await post<IResponseData<string>, ISetupAssessor>({
        endpoint: octEndpoints.auth.setupAccount,
        payload,
        withCredentials: true, // Ensure cookies are sent or received with the request or response
      });
      return response.data;
    } catch (error) {
      console.error(error);
      return thunkApi.rejectWithValue(error);
    }
  }
);

export const setupPasswordAdmin = createAsyncThunk<IUserAuth, ISetupPassword>(
  "auth/setupPasswordAdmin",
  async (payload, thunkApi) => {
    try {
      const response = await post<IResponseData<IUserAuth>, ISetupPassword>({
        endpoint: octEndpoints.auth.setupPassword,
        payload,
        withCredentials: true, // Ensure cookies are sent or received with the request or response
      });
      return response.data;
    } catch (error) {
      console.error(error);
      return thunkApi.rejectWithValue(error);
    }
  }
);

export const forgotPassword = createAsyncThunk<IResponseData<string>, string>(
  "auth/forgotPassword",
  async (payload, thunkApi) => {
    try {
      const response = await post<IResponseData<string>, string>({
        endpoint: octEndpoints.auth.forgotPassword,
        payload,
      });
      return response;
    } catch (error) {
      console.error(error);
      return thunkApi.rejectWithValue(error);
    }
  }
);

export const resetPassword = createAsyncThunk<string, ISetupPassword>(
  "auth/resetPassword",
  async ({ token, ...payload }, thunkApi) => {
    try {
      const response = await post<IResponseData<string>, ISetupPassword>({
        endpoint: octEndpoints.auth.resetPassword,
        payload,
        headers: {
          Authorization: `Bearer ${token}`,
        },
        withCredentials: true, // Ensure cookies are sent or received with the request or response
      });
      return response.data;
    } catch (error) {
      console.error(error);
      return thunkApi.rejectWithValue(error);
    }
  }
);

export const refreshToken = createAsyncThunk<IUserAuth, {refreshToken: string, status: null}>(
  "auth/refreshToken",
  async (payload, thunkApi) => {
    try {
      const response = await post<IResponseData<IUserAuth>, null>({
        endpoint: octEndpoints.auth.refreshToken,
        withCredentials: true, // Ensure cookies are sent or received with the request or response
        payload: {refreshToken: payload.refreshToken}
      });
      return response.data;
    } catch (error) {
      console.error(error);
      return thunkApi.rejectWithValue(error);
    }
  }
);

export const logOut = createAsyncThunk<Boolean, {refreshToken: string, status: null}>(
  "auth/logout",
  async (payload, thunkApi) => {
    try {
      const response = await post<IResponseData<Boolean>, {refreshToken: string, status: null}>({
        endpoint: octEndpoints.auth.logout,
        withCredentials: true, // Ensure cookies are sent or received with the request or response
        payload: {refreshToken: payload.refreshToken}
      });
      return response.data;
    } catch (error) {
      console.error(error);
      return thunkApi.rejectWithValue(error);
    }
  }
);
