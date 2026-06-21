import React, { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./layout.style.css";
import { useAppDispatch, useAppSelector } from "store";
import {
  closeMenuHandler,
  getOpenMenu,
  openMenuHandler,
} from "common/common.slice";
import { useOutsideClickHandling } from "common/common.service";
import { useSelector } from "react-redux";
import {
  authAccessSelector,
  authAccessUserSelector,
  authRoleSelector,
  removeSession,
} from "pages/login/login.slice";
import { ReactComponent as StandaloneIcon } from "assets/img/icons/yansen.svg";
import { ReactComponent as StandaloneIcon2 } from "assets/img/icons/yansen-small-logo.svg";
import { logOut } from "repository/auth.repository";
import useOrientation from "./useOrientation";

export default function Header(): React.ReactElement {
  const expandMenu = useAppSelector(getOpenMenu);
  const user = useSelector(authAccessSelector);
  const userData = useSelector(authAccessUserSelector);
  const wrapperRef = useRef(null);
  const orientation = useOrientation();
  const expandHandler = () =>
    expandMenu ? closeMenuHandler() : openMenuHandler();
  const nav = useNavigate();
  const dispatch = useAppDispatch();
  const userAuth = useSelector(authRoleSelector);

  // Side Menu Right handling
  const [openUserMenu, setOpenUserMenu] = useState(false);
  const [logo, setLogo] = useState(<></>);

  const roleTypeDescription: Record<string, string> = {
    primary_admin: "Primary Admin",
    training_admin: "Training Admin",
    assessor: "Assessor",

    primary_admin_buddy: "Primary Buddy Admin",
    admin_buddy: "Admin Buddy",
    care_buddy: "Care Buddy",
  };

  const setPath = (currentRole: string) => {
    switch (currentRole) {
      case "assessor":
        return "/assessor-coaching-tracker";
      case "primary_admin":
        return "/coaching-tracker";
      case "training_admin":
        return "/coaching-tracker";
      case "primary_admin_buddy":
        return "/case";
      case "admin_buddy":
        return "/case";
      case "care_buddy":
        return "/case";
      default:
        return "/";
    }
  };

  // outside click handler
  useOutsideClickHandling(wrapperRef, () => {
    setOpenUserMenu(false);
  });

  const menuRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpenUserMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    {
      orientation === "landscape"
        ? setLogo(
            <StandaloneIcon
              width={150}
              height={60}
              className="themes-sidebar-icon cursor-pointer 2k:w-[180px] 2k:h-[60px] 3k:w-[240px] 3k:h-[80px] 4k:w-[340px] 4k:h-[120px]"
              onClick={() => nav(setPath(userAuth ?? ""))}
            />,
          )
        : setLogo(
            <StandaloneIcon2
              width={40}
              height={40}
              //className="themes-sidebar-icon cursor-pointer 2k:w-[180px] 2k:h-[60px] 3k:w-[240px] 3k:h-[80px] 4k:w-[340px] 4k:h-[120px]"
              onClick={() => nav(setPath(userAuth ?? ""))}
            />,
          );
    }
  }, [orientation]);

  return (
    <div className="sm:w-screen" ref={wrapperRef}>
      <div className="h-[4rem] overflow-hidden flex items-center justify-between static themes-header px-5 border-b-2 themes-border-brand-v4 w-[100svw]">
        <div className="flex flex-row gap-4 flex-wrap">{logo}</div>

        {/* User Section */}
        <div className="flex justify-end">
          <div
            className="pl-3 items-center flex gap-2"
            onClick={() => {
              setOpenUserMenu(!openUserMenu);
            }}
          >
            <div className="flex flex-1 flex-col leading-[18px] 2k:leading-[26px] 3k:leading-[36px] 4k:leading-[42px]  cursor-pointer">
              <p className="text-size-S 2k:text-size-L 3k:text-size-XL 4k:text-size-3K font-medium">
                {user.data?.name ?? ""}
              </p>
              <p className="text-size-S 2k:text-size-L 3k:text-size-XL 4k:text-size-3K">
                {user.data?.role
                  ? user.data.role === "assessor"
                    ? user.data.rankName
                    : roleTypeDescription[user.data?.role]
                  : ""}
              </p>
            </div>
          </div>
          <div
            onClick={() => {
              setOpenUserMenu(!openUserMenu);
            }}
            className={`cursor-pointer sm:pl-0 pl-3 flex ${userAuth === "assessor" ? "sm:flex" : "sm:hidden"}`}
          >
            <i className="ri-arrow-down-s-line"></i>
          </div>

          {/* Burger Menu */}
          <div
            className={`items-center align-middle gap-4 hidden ${userAuth === "assessor" ? "sm:hidden" : "sm:flex"} md:pl-3 `}
          >
            {/* Additional header in mobile */}
            <div className="mobile-header-additional">
              <i
                className={`ri-menu-line cursor-pointer z-50 text-[1.5rem] 2k:text-[3rem] 3k:text-[4rem] 4k:text-[6rem]`}
                onClick={() => dispatch(expandHandler())}
              />
            </div>

            {/* Breadcrumb */}
            {/* <BreadCrumb action={nav} paths={paths} /> */}
          </div>
          <PopupUserMenu
            menuRef={menuRef}
            isOpen={openUserMenu}
            funcProfile={() => {
              // nav('/profile')
            }}
            funcLogout={() => {
              // logout(user.access?.refresh_token ?? '')
              dispatch(
                logOut({
                  refreshToken: userData?.refreshToken ?? "",
                  status: null,
                }),
              );
              removeSession();
            }}
            setCloseUserMenu={() => {
              setOpenUserMenu(false);
            }}
          />
        </div>
      </div>
    </div>
  );
}

export const PopupUserMenu = ({
  isOpen,
  funcLogout,
  funcProfile,
  menuRef,
  setCloseUserMenu,
}: {
  isOpen: boolean;
  funcLogout: () => void;
  funcProfile: () => void;
  menuRef: React.LegacyRef<HTMLDivElement>;
  setCloseUserMenu: () => void;
}) => {
  // eslint-disable-next-line no-unused-vars
  const showClass = isOpen
    ? " opacity-100 visible duration-300"
    : "opacity-0 invisible ! mt-[3.5rem]";

  return (
    <>
      <div
        ref={menuRef}
        className={`${showClass} rounded-logistical-radius  absolute right-0 top-0 themes-header-profile border border-gray-300 py-1 shadow-md mt-[4.2rem] mr-4 z-[10]`}
      >
        <div className="px-1">
          <div
            className="flex px-4 py-2  pr-11 gap-4 items-center cursor-pointer themes-header-profile-menu rounded"
            onClick={() => {
              funcLogout();
              setCloseUserMenu();
            }}
          >
            <i className="ri-logout-box-r-line"></i>
            Logout
          </div>
        </div>
      </div>
    </>
  );
};
