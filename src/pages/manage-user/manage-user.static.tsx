import { IMeta3, ITableColumn } from "loglines-component";
import { formatDate, formatDateTime } from "common/common.service";

export const adminHeader: ITableColumn<any>[] = [
  {
    label: "Name",
    accessor: "name",
    customBuild: (data) => (
      <div className="flex flex-row gap-2 flex-wrap content-center">
        {data ?? "-"}
      </div>
    ),
  },
  {
    label: "Email Address",
    accessor: "email",
    customBuild: (data) => (
      <div className="flex flex-row gap-2 flex-wrap content-center">
        {data ?? "-"}
      </div>
    ),
  },
  {
    label: "Role",
    accessor: "role",
    customBuild: (data) => (
      <div className={`flex flex-row gap-2 flex-wrap content-center`}>
        {data
          ? data === "primary_admin"
            ? "Primary Admin"
            : "Training Admin"
          : "-"}
      </div>
    ),
  },
  {
    label: "Last Access",
    accessor: "lastAccess",
    customBuild: (data: string) => (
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

export const assessorHeader: ITableColumn<any>[] = [
  {
    label: "Crew ID",
    accessor: "crewCode",
    customBuild: (data) => (
      <div className="flex flex-row gap-2 flex-wrap content-center">
        {data ?? "-"}
      </div>
    ),
  },
  {
    label: "Crew Name",
    accessor: "name",
    customBuild: (data) => (
      <div className="flex flex-row gap-2 flex-wrap content-center">
        {data ?? "-"}
      </div>
    ),
  },
  {
    label: "Crew Rank",
    accessor: "crewRank",
    customBuild: (data) => (
      <div className="flex flex-row gap-2 flex-wrap content-center">
        {data ?? "-"}
      </div>
    ),
  },
  {
    label: "Email Address",
    accessor: "email",
    customBuild: (data) => (
      <div className="flex flex-row gap-2 flex-wrap content-center">
        {data ?? "-"}
      </div>
    ),
  },
  {
    label: "Vessel Name",
    accessor: "vesselName",
    customBuild: (data) => (
      <div className="flex flex-row gap-2 flex-wrap content-center">
        {data ?? "-"}
      </div>
    ),
  },
  {
    label: "Last Access",
    accessor: "lastAccess",
    customBuild: (data) => (
      <div className="flex flex-row gap-2 flex-wrap content-center">
        {data ? formatDateTime(data) : "-"}
      </div>
    ),
  },
  {
    label: "Status",
    accessor: "isCrewActive",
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
              {data === null ? "-" : data ? "Active" : "Inactive"}
            </div>
          </div>
        </div>
      );
    },
  },
];

export const crewAssementHeader2: ITableColumn<any>[] = [
  {
    label: "ID",
    accessor: "id",
  },
  {
    label: "Name",
    accessor: "name",
  },
  {
    label: "Rank",
    accessor: "rank",
  },
  {
    label: "Training Date",
    accessor: "training_date",
  },
  {
    label: "Course",
    accessor: "course",
  },
  {
    label: "Training Center",
    accessor: "training_center",
  },
  {
    label: "Area of Coaching",
    accessor: "area_of_coaching",
  },
  {
    label: "Gap Addressed",
    accessor: "gap_addressed",
    customBuild: (data: any, x: any) => {
      return <div className="flex flex-row gap-2 flex-wrap">{data}</div>;
    },
  },
  {
    label: "Action",
    accessor: "action",
  },
];

export const metaDummy2: IMeta3 = {
  page: 1,
  size: 1,
  total_data: 10,
  data_count: 10,
  total_page: 1,
  is_first: true,
  is_last: true,
  start: 1,
  end: 10,
};
