import { CallApiStatus } from "common/common.interface";

export interface IUserAuth {
  id: string;
  email: string;
  organizationId: string;
  accessToken?: string;
  organizationName: string;
  role: string;
  name?: string;
  rankName?: string;
  setupToken?: string;
  refreshToken?: string
  status?: string;
  userId?: string
}

export interface ISetupPassword {
  newPassword: string;
  confirmPassword: string;
  token?: string;
}

export interface ISetupAssessor {
  crewCode: number;
  email: string;
  newPassword: string;
  confirmPassword: string;
}

export interface IAuth {
  data?: IUserAuth;
  message: string;
  success: boolean;
  accessTokenExpiredAt?: string;
  isTokenExpired?: boolean;
  rememberMe?: { email: string; password: string };
  status?: CallApiStatus;
  statusCode?: number;
  error?: string;
  setupToken?: string
}

export interface ILoginAdminParams {
  emailOrCrewCode: string;
  password: string;
}

export interface ILoginAccessorParams {
  crewCode: number;
  password: string;
}
