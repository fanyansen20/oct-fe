import { formatDate } from "common/common.service";
import { IMeta3, ITableColumn } from "loglines-component";

export const assementTrackerHeader: ITableColumn<any>[] = [
  {
    label: 'Coaching ID',
    accessor: 'coachingCode',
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
    label: "Vessel Name",
    accessor: "vesselName",
    customBuild: (data) => <div className="flex flex-row gap-2 flex-wrap content-center">{data ?? "-"}</div>
  },
  {
    label: "Course Name",
    accessor: "courseCode",
    customBuild: (data) => <div className="flex flex-row gap-2 flex-wrap content-center">{data ?? "-"}</div>
  },
  {
    label: "Training Center",
    accessor: "trainingCenter",
    customBuild: (data) => <div className="flex flex-row gap-2 flex-wrap content-center">{data ?? "-"}</div>
  },
  {
    label: "Training Date",
    accessor: "trainingDate",
    customBuild: (data: any, x: any) => {
      function isOlderThan5Years(dateString: string) {
        const inputDate = new Date(dateString);
        const now = new Date();

        // Create a date representing 5 years ago from now
        const fiveYearsAgo = new Date();
        fiveYearsAgo.setFullYear(now.getFullYear() - 5);

        return inputDate < fiveYearsAgo;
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
  // {
  //   label: "Off Board Date",
  //   accessor: "off_board_date",
  //   tdClassName: "bg-[#EFF7FF]",
  // },
  {
    label: "Coaching Status",
    accessor: "coachingStatus",
    customBuild: (data, x, y, z, rowData) => {
      const getColor = () => {
        switch (data) {
          case "draft":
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
      function capitalizeFirstLetter(string: string) {
        if (!string) return "";
        return string.charAt(0).toUpperCase() + string.slice(1);
      }
      return (
        <div className="self-stretch p-2.5 inline-flex justify-start items-center">
          <div
            className={`h-5 px-1.5 ${getColor()[0]} rounded-sm flex justify-start items-center gap-2.5`}
          >
            <div className={`justify-start ${getColor()[1]} text-xs`}>
              {capitalizeFirstLetter(data)}
            </div>
          </div>
        </div>
      );
    },
  },
  {
    label: "Assessor",
    accessor: "assessorName",
    customBuild: (data) => <div className="flex flex-row gap-2 flex-wrap content-center">{data ?? "-"}</div>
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
  size: 20,
  total_data: 20,
  data_count: 20,
  total_page: 1,
  is_first: true,
  is_last: true,
  start: 1,
  end: 20,
};
