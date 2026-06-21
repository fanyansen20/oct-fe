import { formatDate } from "common/common.service";
import { IMeta3, ITableColumn } from "loglines-component";

export const coachingTrackerHeader: ITableColumn<any>[] = [
  {
    label: "Coaching ID",
    accessor: "coachingCode",
    customBuild: (data) => <div className="flex flex-row gap-2 flex-wrap content-center">{data ?? "-"}</div>
  },
  {
    label: "Crew Name",
    accessor: "crewName",
    customBuild: (data) => <div className="flex flex-row gap-2 flex-wrap content-center">{data ?? "-"}</div>
  },
  {
    label: "Crew Rank",
    accessor: "crewRank",
    customBuild: (data) => <div className="flex flex-row gap-2 flex-wrap content-center">{data ?? "-"}</div>
  },
  {
    label: "Course Name",
    accessor: "courseCode",
    customBuild: (data) => <div className="flex flex-row gap-2 flex-wrap content-center">{data ?? "-"}</div>
  },
  {
    label: "Training Date",
    accessor: "trainingDate",
    customBuild: (data: any, x: any) => {
      function isOlderThan5Years(dateString: string) {
        const inputDate = new Date(dateString);
        const fiveYearsAgo = new Date();
        fiveYearsAgo.setFullYear(fiveYearsAgo.getFullYear() - 5);

        return inputDate <= fiveYearsAgo;
      }
      return (
        <div
          className={`flex flex-row gap-2 flex-wrap content-center ${isOlderThan5Years(data) ? "text-[#D47B5C]" : ""}`}
        >
          {formatDate(data)}
        </div>
      );
    },
  },
  {
    label: "Coaching Duration",
    accessor: "coachingPeriod",
    customBuild: (data: any, x: any) => {
      return (
        <div
          className={`flex flex-row gap-2 flex-wrap content-center`}
        >
          {`${x.coachingPeriod.startDate ? formatDate(x.coachingPeriod.startDate) : ""} - ${x.coachingPeriod.endDate ? formatDate(x.coachingPeriod.endDate) : ""}`}
        </div>
      );
    },
  },
    {
    label: "Off Board Date",
    accessor: "offboardDate",
    tdClassName: "bg-[#EFF7FF]",
    customBuild: (data) => <div className="flex flex-row gap-2 flex-wrap content-center">{data ? formatDate(data) : "-"}</div>
  },
  {
    label: "Coaching Status",
    accessor: "coachingStatus",
    customBuild: (data, x, y, z, rowData) => {
      const getColor = () => {
        switch (data) {
          case "Draft":
            return ["bg-[#E0E5EF]", "text-[#525D73]"];
          case "Ready for Coaching":
            return ["bg-[#FFF7DC]", "text-[#6B540B]"];
          case "In Progress":
            return ["bg-[#EFF7FF]", "text-[#003367]"];
          case "Completed":
            return ["bg-[#DDFBE9]", "text-[#2F6947]"];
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
      return (
        <div className="flex flex-row gap-2 flex-wrap">
          {data}
        </div>
      );
    },
  },
  {
    label: "Action",
    accessor: "action",
  },
];

export const metaDummy2: IMeta3 = {
  page: 1,
  size: 6,
  total_data: 6,
  data_count: 6,
  total_page: 1,
  is_first: true,
  is_last: true,
  start: 1,
  end: 6,
};
