import { RunsTable } from "./runs-table";
import { envVariables } from "../../utils/env";

export default async function RunsPage() {
  const { API_URL } = envVariables(process.env);
  const request = await fetch(`${API_URL}/runs`, {
    cache: "no-store",
  });

  if (!request.ok) {
    throw new Error("Failed to fetch runs");
  }
  const data = await request.json();

  return (
    <div>
      <h1>Runs</h1>
      <RunsTable data={data.items} />
    </div>
  );
}
