import { formatDateTime } from "common/common.service";
import { ITabItem, ITableColumn } from "loglines-component";

export const careBuddyAdminHeader: ITableColumn<any>[] = [
  {
    label: "Name",
    accessor: "name",
    width: 100,
    customBuild: (data) => (
      <div className="flex flex-row gap-2 flex-wrap content-center">
        {data ?? "-"}
      </div>
    ),
  },
  {
    label: "Email Address",
    accessor: "email",
    width: 200,
    customBuild: (data) => (
      <div className="flex flex-row gap-2 flex-wrap content-center">
        {data ?? "-"}
      </div>
    ),
  },
  {
    label: "Role",
    accessor: "role",
    width: 150,
    customBuild: (data) => {
      const getRole = () => {
        switch (data) {
          case 'primary_admin_buddy':
            return 'Primary Buddy';
          case 'admin_buddy':
            return 'Buddy Admin';
          default:
            return '-';
        }
      };

      return (
        <div className="flex flex-row gap-2 flex-wrap content-center">
          {getRole() ?? "-"}
        </div>
      );
    },
  },
  {
    label: "Last Access",
    accessor: "lastAccess",
    width: 120,
    customBuild: (data) => (
      <div className="flex flex-row gap-2 flex-wrap content-center">
        {data ? formatDateTime(data) : "-"}
      </div>
    ),
  },
  {
    label: "Status",
    accessor: "isActive",
    customBuild: (data: any, x, y, z, rowData) => {
      const getColor = () => {
        switch (data) {
          case false:
            return ["bg-[#FFEEEA]", "text-[#8E4A32]"];
          case true:
            return ["bg-[#DDFBE9]", "text-[#2F6947]"];
          default:
            return ["bg-[#FFEEEA]", "text-[#8E4A32]"];
        }
      };
      return (
        <div className="self-stretch p-2.5 inline-flex justify-start items-center">
          <div
            className={`h-5 px-1.5 ${getColor()[0]} rounded-sm flex justify-start items-center gap-2.5`}
          >
            <div className={`justify-start ${getColor()[1]} text-xs`}>
              {data === null ? "-" : data ? "Active" : "Suspended"}
            </div>
          </div>
        </div>
      );
    },
  },
];

export const careBuddyHeader: ITableColumn<any>[] = [
  {
    label: "Crew ID",
    accessor: "crewCode",
    width: 100,
    customBuild: (data) => (
      <div className="flex flex-row gap-2 flex-wrap content-center">
        {data ?? "-"}
      </div>
    ),
  },
  {
    label: "Crew Name",
    accessor: "name",
    width: 100,
    customBuild: (data) => (
      <div className="flex flex-row gap-2 flex-wrap content-center">
        {data ?? "-"}
      </div>
    ),
  },
  {
    label: "Crew Rank",
    accessor: "crewRank",
    width: 100,
    customBuild: (data) => (
      <div className="flex flex-row gap-2 flex-wrap content-center">
        {data ?? "-"}
      </div>
    ),
  },
  {
    label: "Email Address",
    accessor: "email",
    width: 200,
    customBuild: (data) => (
      <div className="flex flex-row gap-2 flex-wrap content-center">
        {data ?? "-"}
      </div>
    ),
  },
  {
    label: "Vessel",
    accessor: "vesselName",
    width: 200,
    customBuild: (data) => (
      <div className="flex flex-row gap-2 flex-wrap content-center">
        {data ?? "-"}
      </div>
    ),
  },
  {
    label: "Last Access",
    accessor: "lastAccess",
    width: 120,
    customBuild: (data) => (
      <div className="flex flex-row gap-2 flex-wrap content-center">
        {data ? formatDateTime(data) : "-"}
      </div>
    ),
  },
  {
    label: "Status",
    accessor: "isActive",
    customBuild: (data: any, x, y, z, rowData) => {
      const getColor = () => {
        switch (data) {
          case false:
            return ["bg-[#FFEEEA]", "text-[#8E4A32]"];
          case true:
            return ["bg-[#DDFBE9]", "text-[#2F6947]"];
          default:
            return ["bg-[#FFEEEA]", "text-[#8E4A32]"];
        }
      };
      return (
        <div className="self-stretch p-2.5 inline-flex justify-start items-center">
          <div
            className={`h-5 px-1.5 ${getColor()[0]} rounded-sm flex justify-start items-center gap-2.5`}
          >
            <div className={`justify-start ${getColor()[1]} text-xs`}>
              {data === null ? "-" : data ? "Active" : "Suspended"}
            </div>
          </div>
        </div>
      );
    },
  },
];
