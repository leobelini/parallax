import { RunsTable } from "./runs-table";

export default async function RunsPage() {
  const request = await fetch("http://localhost:4000/runs",{
    cache: "no-store"
  })

  if(!request.ok) {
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