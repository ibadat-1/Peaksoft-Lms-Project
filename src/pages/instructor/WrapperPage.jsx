import { useSearchParams } from "react-router-dom";
import MaterialsPage from "./MaterialsPage";
import { GroupseTable } from "./GroupseTable";

export const WrapperPage = () => {
  const [searchParams] = useSearchParams();
  const role = searchParams.get("role");
  return <>{role === "teacher" ? <MaterialsPage /> : <GroupseTable />}</>;
};
