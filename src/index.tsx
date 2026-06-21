import ReactDOM from "react-dom/client";
import reportWebVitals from "./reportWebVitals";
import { Provider } from "react-redux";
import { persistor, store } from "./store";
import { PersistGate } from "redux-persist/integration/react";
import { HashRouter } from "react-router-dom";
import AppRoute from "AppRoute";
import { Suspense } from "react";
import "./config/config-i18n.service";

// styling
import "remixicon/fonts/remixicon.css";
import "./index.css";
import "./layout/layout.style.css";
import "themes/yansen.themes.css";

// yansen kpi custom styling
import "loglines-component/index.css";

// yansen kpi custom styling
import "common/styles/_index.style.css";

import { ToastContainer } from "react-toastify";
import { ToastProvider } from "context/Toast.context";

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement,
);

root.render(
  <Provider store={store}>
    <PersistGate loading={null} persistor={persistor}>
      <HashRouter>
        <Suspense>
          <ToastProvider>
            <AppRoute />
          </ToastProvider>
          <ToastContainer limit={1} />
        </Suspense>
      </HashRouter>
    </PersistGate>
  </Provider>,
);

reportWebVitals();
