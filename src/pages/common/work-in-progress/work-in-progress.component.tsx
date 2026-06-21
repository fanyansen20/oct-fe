import { ReactComponent as LogoLogistical } from "sets/img/icons/yansen-full-logo.svg";

export default function WIP() {
  return (
    <div className="container-global h-inherit">
      <div className="flex p-10 text-center h-inherit flex-wrap justify-center content-center">
        <LogoLogistical className="" />
      </div>
    </div>
  );
}

export function WIP2() {
  return (
    <div className="container-global h-inherit">
      <div className="flex p-10 text-center h-inherit flex-wrap justify-center content-center">
        Work In Progress...
      </div>
    </div>
  );
}

export function DashboardInProgress() {
  return (
    <div className="container-global content-full-height flex items-center justify-center">
      <LogoLogistical className={`themes-icon-brand`} />
    </div>
  );
}
