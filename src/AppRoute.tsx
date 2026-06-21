import App from "App";
import { ToastProvider } from "context/Toast.context";
import { IRoute } from "common/common.interface";
import { useConfig } from "config/config.service";
import Page404 from "pages/common/404-page/404-page.component";
import { Route, Routes, Navigate } from "react-router-dom";
import { getRoutes as routeApp } from "./common/routes/routes";
import LoginTrainingAdmin from "pages/login/login-training-admin.component";
import SetupPassword from "pages/login/setup-password.component";
import SetupPasswordAdmin from "pages/login/setup-password-admin.component";
import ForgotPassword from "pages/login/forgot-password.component";
import { useSelector } from "react-redux";
import { authAccessSelector } from "pages/login/login.slice";

const AppRoute: React.FC = () => {
  useConfig();
  const user = useSelector(authAccessSelector);// assuming your user context

  const checkAccess = (roles?: string[]) => {
    if (!roles) return true; // no restriction
    return roles.includes(user.data?.role ?? "");
  };

  const loadMenu = (idx: number, path: string, Content?: React.ComponentType<any>, roles?: string[]) => {
    if (!Content) return null;

    if (!checkAccess(roles)) {
      return <Route key={idx} path={path} element={<Navigate to="/*" />} />;
    }
    return <Route key={idx} path={path} element={<Content />} />;
  };

  const loadSubMenu = (sub?: IRoute[]) => {
    return sub?.map((item, idxx) => {
      if (!item.Content) return null;

      if (!checkAccess(item.roles)) {
        return <Route key={idxx} path={item.path} element={<Navigate to="/*" />} />;
      }

      return <Route key={idxx} path={item.path} element={<item.Content />} />;
    });
  };

  return (
    <Routes>
      {/* Routes Before Login */}
      {/* <Route path="/login" element={<Login />} /> */}
      <Route path="/login" element={<LoginTrainingAdmin />} />
      <Route path="/setup-account" element={<SetupPassword />} />
      <Route path="/setup-account-admin" element={<SetupPasswordAdmin />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/forgot-password-admin" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<SetupPasswordAdmin />} />

      {/* Routes After Login */}
      <Route element={<App />}>
        {routeApp().map(({ Content, path, sub, roles }: IRoute, idx: number) => {
          if (sub && sub.length > 0) {
            // has sub menus
            if (Content) {
              return [
                loadMenu(idx, path, Content, roles),
                loadSubMenu(sub),
              ];
            }
            return loadSubMenu(sub);
          } else {
            return loadMenu(idx, path, Content, roles);
          }
        })}
      </Route>

      {/* 404 */}
      <Route path="/*" element={<Page404 />} />
    </Routes>
  );
};

export default AppRoute;
