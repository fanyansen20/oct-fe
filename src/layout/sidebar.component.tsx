import React from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import clsx from "clsx";

import { IRoute } from "common/common.interface";
import { useAppDispatch, useAppSelector } from "store";
import {
  closeMenuHandler,
  openMenuHandler,
  getOpenMenu,
  closeSideModalHandler,
} from "common/common.slice";
import { clientVersionSelector } from "config/config.slice";
import { authAccessSelector, removeSession } from "pages/login/login.slice";
import { getRoutes } from "common/routes/routes";

import Menu from "./menu/menu.component";
import { ReactComponent as StandaloneIcon } from "assets/img/icons/yansen.svg";

import "./layout.style.css";

// ---------------- Utils ----------------
const isMobile = () => window.matchMedia("(max-width: 768px)").matches;

const getFilteredRoutes = (user: any): IRoute[] =>
  getRoutes().filter(
    (r) => !r.roles || r.roles.includes(user?.data?.role ?? ""),
  );

// ---------------- Component ----------------
const Sidebar = ({ className }: { className: string }) => {
  const nav = useNavigate();
  const dispatch = useAppDispatch();

  const isExpand = useAppSelector(getOpenMenu);
  const clientVersion = useAppSelector(clientVersionSelector);
  const user = useSelector(authAccessSelector);

  const handleExpandToggle = () =>
    dispatch(isExpand ? closeMenuHandler() : openMenuHandler());

  const handleAction = (path: string) => {
    dispatch(closeSideModalHandler());
    dispatch(closeMenuHandler());
    nav(path);
  };

  const filteredRoutes = getFilteredRoutes(user);

  // Sidebar width logic
  const sidebarWidth = isExpand
    ? "sm:w-[100svw] w-[250px]"
    : "sm:w-0 sm:ml-[-80px] w-[82px] 2k:w-[100px] 3k:w-[130px] 4k:w-[160px]";

  const mobilePadding = isExpand ? "sm:p-[16px]" : "sm:py-[16px]";

  return (
    <div
      className={clsx(
        "themes-sidebar sm:border-t mobile-version z-[999] top-0",
        className,
      )}
    >
      {/* Logo */}
      <div className="hidden themes-sidebar-header min-w-[82px] w-full justify-between items-center border-b-2 themes-border-brand-v4">
        <div className="logo-animation w-full flex justify-between items-center px-5">
          <StandaloneIcon
            width={120}
            height={40}
            onClick={() => nav("/")}
            className={clsx(
              "themes-sidebar-icon cursor-pointer transition-opacity duration-500",
              isExpand ? "opacity-100" : "opacity-0",
            )}
          />
        </div>
      </div>

      {/* Routes */}
      <div
        className={clsx(
          "border-r themes-border-color flex flex-col justify-between top-0 left-0 transition-all ease-in-out duration-500 sm:overflow-hidden border-[#f6f7fb] transform px-5 pt-2 h-full",
          sidebarWidth,
          mobilePadding,
        )}
      >
        <div className="flex-auto flex flex-col overflow-hidden">
          {filteredRoutes
            .filter((route) => route.show)
            .map((route, idx) => (
              <Menu
                {...route}
                key={idx}
                showName={isExpand}
                openSideBar={() => dispatch(openMenuHandler())}
                action={(path) => {
                  handleAction(path);
                }}
              />
            ))}

          {/* Logout */}
          <div className="hidden sm:flex">
            <Menu
              showName={isExpand}
              openSideBar={() => dispatch(openMenuHandler())}
              action={(path) => {
                handleAction(path);
                removeSession();
              }}
              text="Logout"
              path="#"
              icon="ri-logout-box-r-line"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="absolute bottom-2 py-4 px-0 text-center text-size-XS">
          V {clientVersion?.version}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
