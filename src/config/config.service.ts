import axios from "axios";
import { authAccessSelector, sessionTimeOut } from "pages/login/login.slice";
import { useSelector } from "react-redux";
import { IBuildVersion, IConfig } from "./config.interface";
import { useEffect, useRef, useState } from "react";
import {
  currentThemeSelector,
  setClientVersion,
  setConfig,
  setTheme,
} from "./config.slice";
import { store, useAppDispatch } from "store";
import { ThemeType } from "common/common.interface";
import { IAuth } from "repository/interface/auth.interface";
import { getLoglinesComponentTag } from "loglines-component";
import axiosInstance from "./axios-instance.config";

export const useConfig = () => {
  const dispatch = useAppDispatch();

  const auth: IAuth = useSelector(authAccessSelector);
  const token = auth.data?.accessToken;
  const setupToken = auth.data?.setupToken;
  const authorizationToken = setupToken || token;

  const currentTheme: ThemeType = useSelector(currentThemeSelector);
  const [sessionExpDate, setSessionExpDate] = useState<Date | null>(null);
  const [triggerEvent, setTriggerEvent] = useState<boolean>(false);

  // check session function
  const checkSession = (sess?: Date) => {
    if (!sess) return;

    const now = new Date();
    if (sess < now) {
      sessionTimeOut();
      setSessionExpDate(null);
    }
  };

  const checkSessionRef = useRef(() => {
    checkSession();
  });

  // Update checkSessionRef.current whenever sessionExpDate changes
  useEffect(() => {
    const cSessionRef = checkSessionRef.current;
    if (!sessionExpDate) {
      window.removeEventListener("mousemove", cSessionRef);
      return;
    }

    checkSessionRef.current = () => {
      checkSession(sessionExpDate);
    };
    setTimeout(() => {
      setTriggerEvent(!triggerEvent);
    }, 400);
  }, [sessionExpDate]);

  useEffect(() => {
    const checkSession = checkSessionRef.current;
    window.addEventListener("mousemove", checkSession);
  }, [triggerEvent]);

  // axios -------------------------------------------------------------------
  if (authorizationToken) {
    axiosInstance.defaults.headers.common["Content-Type"] = "application/json";
    axiosInstance.defaults.headers["Access-Control-Allow-Origin"] = "*";
    axiosInstance.defaults.headers.common.Accept = "application/json";
    axiosInstance.defaults.headers.common.Authorization =
      authorizationToken && `Bearer ${authorizationToken}`;
  }

  // use Effect ---------------------------------------------------------------
  useEffect(() => {
    starting();
  }, []);

  //   useEffect(() => {
  //     if (token === "" || !token) starting();
  //   }, [auth]);

  useEffect(() => {
    const theme = currentTheme ?? "default";
    const body = document.body;
    body.removeAttribute("class");
    body.classList.add(theme);
  }, [currentTheme]);

  useEffect(() => {
    // handling session)
    // if (!token) {
    //   navigate("/login");
    //   // reset store
    //   resetStore()
    // } else {
    //   // Check Session ----------------------------------
    //   const jwtPayload = JSON.parse(window.atob(token.split('.')[1]))
    //   // Replace timestamp_variable with your timestamp
    //   const timestamp: number = jwtPayload.exp
    //   // Convert timestamp to milliseconds
    //   var sessionDate = new Date(timestamp * 1000)
    //   // Get current time
    //   var now = new Date()
    //   // Compare timestamps
    //   if (sessionDate < now) {
    //       sessionTimeOut()
    //       setSessionExpDate(null)
    //   }
    //   // trigger event listener
    //   setSessionExpDate(sessionDate)
    //   // End Check Session ----------------------------------
    // }
  }, [auth]);

  // function ---------------------------------------------------------------
  const starting = async () => {
    try {
      // get from selector
      const timestamp = Date.now();
      axios
        .get("/config.json?p=" + timestamp, {
          // query URL without using browser cache
          headers: {
            "Cache-Control": "no-cache",
            Pragma: "no-cache",
            Expires: "0",
          },
        })
        .then((data) => {
          const conf = data.data;
          const cf: IConfig = {
            ...conf,
          };
          dispatch(setConfig(cf));

          // Set Theme Color used
          if (!currentTheme) {
            dispatch(setTheme("bright-sky-blue-themes"));
          }
        });

      // get build version
      axios
        .get<IBuildVersion>("/build-version.json?p=" + timestamp)
        .then((data) => {
          const buildVersion = data.data;
          const version = buildVersion.version;
          const lastBuild = buildVersion.lastBuild;
          console.info(
            "Loglines" +
              "\ Version: " +
              version +
              "\nLast Build: " +
              lastBuild +
              "\nComponent: #" +
              getLoglinesComponentTag()
          );
          const nbv: IBuildVersion = {
            ...buildVersion,
          };
          dispatch(setClientVersion(nbv));
        });
    } catch (e) {
      console.log(e);
    }
  };
};

export function getConfig(): IConfig {
  const state = store.getState();
  return state.config.config;
}
