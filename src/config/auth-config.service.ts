import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import { authAccessUserSelector } from "pages/login/login.slice";
import { useNavigate } from "react-router-dom";
import axiosInstance from "./axios-instance.config";

const useAuthConfig = () => {
  const navigate = useNavigate();
  const authData = useSelector(authAccessUserSelector);
  const token = authData?.accessToken;

  useEffect(() => {
    if (!token) {
      delete axiosInstance.defaults.headers.common.Authorization;

      navigate("/login");
    }
  }, [token, navigate]);
};

export default useAuthConfig;
