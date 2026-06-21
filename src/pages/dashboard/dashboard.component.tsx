import putawayCedea from "assets/img/icons/yansen-full-logo.png";
import { useEffect } from "react";
export default function WIP() {
  return <Dashboard />;
}

export function Dashboard() {
  return (
    <>
      <div className="content-full-height w-full pt-0 bg-white flex flex-col justify-center content-center flex-wrap">
        <img className="logo h-[50px]" src={putawayCedea} />
      </div>
    </>
  );
}
