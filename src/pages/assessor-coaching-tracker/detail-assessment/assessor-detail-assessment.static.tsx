import { formatDate, formatDateTime } from "common/common.service";
import { IMeta3, ITableColumn } from "loglines-component";

export const areaOfWeaknessHeader: ITableColumn<any>[] = [
  {
    label: "No",
    accessor: "no",
    width: 10,
    customBuild: (data, rowData, c, d, e, index, g) => {
      return (
        <div className={`flex flex-row gap-2 flex-wrap content-center`}>
          {(index ?? 1) + 1}
        </div>
      );
    },
  },
  {
    label: "Area of Weakness",
    accessor: "areaOfWeakness",
    className: "!max-w-[100%]",
    customBuild: (data, x, y, z, rowData) => {
      return (
        <div className={`flex flex-row gap-2 flex-wrap content-center`}>
          {data ? data : "-"}
        </div>
      );
    },
  },
  {
    label: "Area",
    accessor: "area",
    customBuild: (data, x, y, z, rowData) => {
      return (
        <div className={`flex flex-row gap-2 flex-wrap content-center`}>
          {data ? data : "-"}
        </div>
      );
    },
  },
  {
    label: "Gap Addressed",
    accessor: "gapAddressed",
    customBuild: (data, x, y, z, rowData) => {
      const getColor = () => {
        switch (data) {
          case "Pending":
            return ["bg-[#FFF7DC]", "text-[#6B540B]"];
          case "Yes":
            return ["bg-[#DDFBE9]", "text-[#2F6947]"];
          case "No":
            return ["bg-[#FFEEEA]", "text-[#992800]"];
          default:
            return ["bg-[#E0E5EF]", "text-[#525D73]"];
        }
      };
      return (
        <div className="self-stretch p-2.5 inline-flex justify-start items-center">
          <div
            className={`h-5 px-1.5 ${getColor()[0]} rounded-sm flex justify-start items-center gap-2.5`}
          >
            <div className={`justify-start ${getColor()[1]} text-xs`}>
              {data}
            </div>
          </div>
        </div>
      );
    },
  },
  {
    label: "Remarks",
    accessor: "remarks",
    customBuild: (data, x, y, z, rowData) => {
      return (
        <div className={`flex flex-row gap-2 flex-wrap content-center`}>
          {data ? data : "-"}
        </div>
      );
    },
  },
  {
    label: "Latest Assessor",
    accessor: "latestAssessor",
    customBuild: (data, x, y, z, rowData) => {
      return (
        <div className={`flex flex-row gap-2 flex-wrap content-center`}>
          {data ? data : "-"}
        </div>
      );
    },
  },
  {
    label: "Latest Vessel",
    accessor: "vessel",
    customBuild: (data, x, y, z, rowData) => {
      return (
        <div className={`flex flex-row gap-2 flex-wrap content-center`}>
          {data ? data : "-"}
        </div>
      );
    },
  },
  {
    label: "Last Update",
    accessor: "lastUpdate",
    customBuild: (data, x, y, z, rowData) => {
      return (
        <div className={`flex flex-row gap-2 flex-wrap content-center`}>
          {data ? formatDate(data) : "-"}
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
    customBuild: (data: any, x: any) => {
      return (
        <div className="flex flex-row gap-2 flex-wrap">
          <img className="self-center rounded-full h-[30px]" src={x.imageUrl} />
          <div className="self-center content-center">{data}</div>
        </div>
      );
    },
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
  },
  {
    label: "Action",
    accessor: "action",
  },
];

export const coachingHistoryHeader: ITableColumn<any>[] = [
  {
    label: "No",
    accessor: "no",
    width: 10,
    customBuild: (data, rowData, c, d, e, index, g) => {
      return (
        <div className={`flex flex-row gap-2 flex-wrap content-center`}>
          {(index ?? 1) + 1}
        </div>
      );
    },
  },
  {
    label: "Gap Addressed",
    accessor: "gapAddressed",
    customBuild: (data, x, y, z, rowData) => {
      const getColor = () => {
        switch (data) {
          case "Pending":
            return ["bg-[#FFF7DC]", "text-[#6B540B]"];
          case "Yes":
            return ["bg-[#DDFBE9]", "text-[#2F6947]"];
          case "No":
            return ["bg-[#FFEEEA]", "text-[#992800]"];
          default:
            return ["bg-[#E0E5EF]", "text-[#525D73]"];
        }
      };
      return (
        <div className="self-stretch p-2.5 inline-flex justify-start items-center">
          <div
            className={`h-5 px-1.5 ${getColor()[0]} rounded-sm flex justify-start items-center gap-2.5`}
          >
            <div className={`justify-start ${getColor()[1]} text-xs`}>
              {data}
            </div>
          </div>
        </div>
      );
    },
  },
  {
    label: "Remarks",
    accessor: "remarks",
    customBuild: (data, x, y, z, rowData) => {
      return (
        <div className={`flex flex-row gap-2 flex-wrap content-center`}>
          {data ? data : "-"}
        </div>
      );
    },
  },
  {
    label: "Vessel",
    accessor: "vessel",
    customBuild: (data, x, y, z, rowData) => {
      return (
        <div className={`flex flex-row gap-2 flex-wrap content-center`}>
          {data ? data : "-"}
        </div>
      );
    },
  },
  {
    label: "Assessor",
    accessor: "assessor",
    customBuild: (data, x, y, z, rowData) => {
      return (
        <div className={`flex flex-row gap-2 flex-wrap content-center`}>
          {data ? data : "-"}
        </div>
      );
    },
  },
  {
    label: "Last Update",
    accessor: "time",
    customBuild: (data, x, y, z, rowData) => {
      return (
        <div className={`flex flex-row gap-2 flex-wrap content-center`}>
          {data ? formatDateTime(data) : "-"}
        </div>
      );
    },
  },
];

export const metaDummy2: IMeta3 = {
  page: 1,
  size: 4,
  total_data: 4,
  data_count: 4,
  total_page: 1,
  is_first: true,
  is_last: true,
  start: 1,
  end: 4,
};
