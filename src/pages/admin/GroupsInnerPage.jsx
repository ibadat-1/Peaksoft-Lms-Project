import { useParams } from "react-router-dom";
import { Table } from "../../components/UI/Table";
import { GROUPS_COLUMNS } from "../../utils";
import { useGetGroupByIdQuery } from "../../redux/api/group.service";

export const GroupsInnerPage = () => {
  const { groupId } = useParams();
  const { data = [] } = useGetGroupByIdQuery(groupId, { skip: !groupId });
  return (
    <div>
      <Table columns={GROUPS_COLUMNS} data={data} />
    </div>
  );
};
