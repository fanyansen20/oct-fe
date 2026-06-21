import { ITableColumn } from "loglines-component";
import { BadgeProps, BadgesType, EnumCaseStatus } from "./case.interface";
import { ICaseList } from "repository/interface/case.interface";
import { formatDateTime } from "common/common.service";

const CategoryBadge: React.FC<BadgeProps> = ({ badges, label }) => {
  const getCategoryColor = (bdgs: BadgesType): string => {
    const colors: Record<BadgesType, string> = {
      "access barriers and external factors": "bg-[#E1E8FE] text-[#4A4682]",
      "work and financial stressors": "bg-[#FAE3C7] text-[#C33C17]",
      "substance use and addiction": "bg-[#B8F0FF] text-[#296575]",
      "social and relational factors": "bg-[#EFF7FF] text-[#003367]",
      "psychological and emotional factors": "bg-[#FFF7DC] text-[#6B540B]",
      other: "bg-gray-100 text-gray-800",
      resolved: "bg-[#ddfbe9] text-[#2f6947]",
      unresolved: "bg-[#e0e5ef] text-[#525d73]",
      draft: "bg-[#e0e5ef] text-[#525d73]",
    };

    return colors[bdgs] || colors.other;
  };

  return (
    <div className="self-stretch p-[8px] bg-transparent border-[#c1c9da] inline-flex justify-start items-center">
      <div
        className={`rounded-sm ${getCategoryColor(badges)} px-[6px] py-[3px] flex justify-start items-center`}
      >
        <div className="justify-start text-xs font-normal">{label}</div>
      </div>
    </div>
  );
};

export const caseHeader: ITableColumn<any>[] = [
  {
    label: "Case ID",
    accessor: "caseCode",
    customBuild: (data) => (
      <div className="flex flex-row gap-2 flex-wrap content-center">
        {data ?? "-"}
      </div>
    ),
  },
  {
    label: "Subject",
    accessor: "subject",
    customBuild: (data) => (
      <div className="flex flex-row gap-2 flex-wrap content-center">
        {data ?? "-"}
      </div>
    ),
  },
  {
    label: "Crew Name",
    accessor: "crewName",
    customBuild: (data) => (
      <div className="flex flex-row gap-2 flex-wrap content-center">
        {data ?? "-"}
      </div>
    ),
  },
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
    label: "Crew Rank",
    accessor: "crewRank",
    customBuild: (data) => (
      <div className="flex flex-row gap-2 flex-wrap content-center">
        {data ?? "-"}
      </div>
    ),
  },
  {
    label: "Buddy Name",
    accessor: "buddyName",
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
    label: "Case Created Date",
    accessor: "consultationDate",
    customBuild: (data) => (
      <div className="flex flex-row gap-2 flex-wrap content-center">
        {data ? formatDateTime(data) : "-"}
      </div>
    ),
  },
  {
    label: "Resolve Date",
    accessor: "resolveDate",
    customBuild: (data) => (
      <div className="flex flex-row gap-2 flex-wrap content-center">
        {data ? formatDateTime(data) : "-"}
      </div>
    ),
  },
  // {
  //   label: "Case Category",
  //   accessor: "caseCategory",
  //   customBuild: (data) => {
  //     return (
  //       <div className="flex flex-row gap-2 flex-wrap content-center align-middle">
  //         {data ? (
  //           <CategoryBadge
  //             badges={data.toLowerCase() as BadgesType}
  //             label={data}
  //           />
  //         ) : (
  //           "-"
  //         )}
  //       </div>
  //     );
  //   },
  // },
  {
    label: "Case Category",
    accessor: "caseCategory",
  },
  {
    label: " Sub Category",
    accessor: "caseSubCategory",
  },
  {
    label: "Stage",
    accessor: "stageStatus",
    customBuild: (data) => {
      return (
        <div className="flex flex-row gap-2 flex-wrap content-center align-middle">
          <CategoryBadge
            badges={data?.toLowerCase() as BadgesType}
            label={data}
          />
        </div>
      );
    },
  },
];
