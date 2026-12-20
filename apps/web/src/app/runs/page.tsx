import type { Run } from "@parallax/contracts/runs";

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
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Batch Date</th>
            <th>Status</th>
            <th>Total Divergences</th>
          </tr>
        </thead>
        <tbody>
          {data.items.length === 0 && (
            <tr>
              <td colSpan={5}>No runs found</td>
            </tr>
          )}
          
          {data.items.map((run: Run) => (
            <tr key={run.id}>
              <td>{run.id}</td>
              <td>{run.name}</td>
              <td>{run.batchDate}</td>
              <td>{run.status}</td>
              <td>{run.totalDivergences}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}