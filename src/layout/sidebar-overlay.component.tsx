import React from "react";
import { useNavigate } from "react-router-dom";
import { IRoute } from "common/common.interface";
import { useAppDispatch, useAppSelector } from "store";
import {
  closeMenuHandler,
  openMenuHandler,
  getOpenMenu,
} from "common/common.slice";
import Menu from "./menu/menu.component";
import "./layout.style.css";
import { clientVersionSelector } from "config/config.slice";

// icons & logos
import { getRoutes } from "common/routes/routes";

const SidebarOverlay: React.FC = () => {
  const nav = useNavigate();
  const dispatch = useAppDispatch();
  const isExpand = useAppSelector(getOpenMenu);
  const clientVersion = useAppSelector(clientVersionSelector);

  const expandHandler = () =>
    isExpand ? closeMenuHandler() : openMenuHandler();

  // sliding sidebar behavior
  const baseSidebarWidth = "w-[250px] sm:w-[100svw]";
  const transformClass = isExpand ? "translate-x-0" : "translate-x-[-100%]";
  const overlayActive = isExpand
    ? "visible pointer-events-auto fade-in overflow-auto"
    : "invisible pointer-events-none fade-out";

  const mobilePadding = isExpand ? "sm:p-[16px]" : "sm:py-[16px]";

  function isMobile() {
    return window.matchMedia("(max-width: 768px)").matches;
  }

  const actionHandler = (path: string) => {
    dispatch(closeMenuHandler());
    if (isMobile()) {
      dispatch(closeMenuHandler());
    }
    nav(path);
  };

  // menu classification
  const menuSections = [
    { title: "Inventory Dashboard", category: "inventory-dashboard" },
    { title: "Warehouse Transaction", category: "warehouse-transaction" },
    { title: "Warehouse Operations", category: "warehouse-operations" },
    { title: "System Configuration", category: "system-configuration" },
  ];

  return (
    <div>
      <div
        onMouseEnter={() => dispatch(openMenuHandler())}
        onMouseLeave={() => dispatch(closeMenuHandler())}
        className={`themes-sidebar order-1 sm:border-t mobile-version z-[999] absolute ${transformClass} ${baseSidebarWidth} transition-all ease-in-out duration-[0.5s]`}
      >
        <div>
          {/* Routes */}
          <div
            className={`flex flex-col justify-between top-0 left-0 transition-all ease-in-out duration-[0.5s]  sm:overflow-hidden border-[#f6f7fb] h-[calc(100svh-4rem)] transform shadow-sm  ${mobilePadding} px-5 pt-2`}
          >
            <div className="flex flex-col h-screen overflow-auto">
              {getRoutes().map((route: IRoute, idx: number) => (
                <div className="border-b-[1px] p-3">
                  <p className="text-size-S font-semibold pb-2">{route.text}</p>
                  <div
                    key={idx}
                    onClick={() => {
                      if (!route.sub) {
                        dispatch(expandHandler());
                      }
                    }}
                  >
                    <Menu
                      {...route}
                      showName={isExpand}
                      openSideBar={() => dispatch(openMenuHandler())}
                      action={actionHandler}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex-1 py-4 px-0 text-center text-size-XS">
              V {clientVersion?.version}
            </div>
          </div>
        </div>
      </div>
      {/* overlay */}
      <div
        className={`fixed inset-0 z-[998] sm:hidden bg-gray-800 transition-all duration-300 ease-in-out sidebar-overlay ${overlayActive}`}
        onClick={() => dispatch(closeMenuHandler())}
      />
    </div>
  );
};

export default SidebarOverlay;
