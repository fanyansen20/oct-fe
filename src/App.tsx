import useAuthConfig from "config/auth-config.service";
import Content from "layout/content.component";
import Header from "layout/header.component";
import Sidebar from "layout/sidebar.component";
import { authRoleSelector } from "pages/login/login.slice";
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Outlet } from "react-router";

function App(): React.ReactElement {
  useAuthConfig();
  const divRef = useRef<HTMLDivElement | null>(null);
  const [height, setHeight] = useState<number>(0);
  const [width, setWidth] = useState<number>(0);

  const userRole = useSelector(authRoleSelector)

  useEffect(() => {
    if (divRef.current) {
      setHeight(divRef.current.offsetHeight); // get height in px
      setWidth(divRef.current.offsetWidth); // get height in px
      console.log(height, width)
    }
  }, [divRef.current]);

  return (
    <div className="logistical-layout">
      <div className="flex">
        <div className={`flex-grow flex flex-col mobile:overflow-hidden overflow-clip`} ref={divRef}>
          <Header />
          <div className={`flex h-[${height}] w-[${width}]`} >
            <Sidebar className={`h-[${height}] ${userRole === 'assessor' && 'hidden'}`}/>
            <div className={`logistical-content h-[${height}] w-[${width}]`}>
              <Content>
                <Outlet />
              </Content>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
