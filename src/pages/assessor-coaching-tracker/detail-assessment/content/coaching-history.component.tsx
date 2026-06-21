import { Table } from "loglines-component";
import { ICoachingHistory } from "repository/interface/adminCT.interface";
import { coachingHistoryHeader } from "../assessor-detail-assessment.static";

function CoachingHistory({ data, isLoading }: { data: ICoachingHistory[], isLoading: boolean }) {
  return <div className="flex flex-col overflow-x-scroll">
    <Table data={data} headers={coachingHistoryHeader} loading={isLoading} moduleTitle={""} usePagination={false} className="coaching" />
  </div>;
}

export default CoachingHistory;
