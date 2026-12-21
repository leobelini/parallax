import type { Run } from "@parallax/contracts/runs";

interface Props {
  data: Run[];
}

export function RunsTable({ data }: Props) {
  return (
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
        {data.length === 0 && (
          <tr>
            <td colSpan={5}>No runs found</td>
          </tr>
        )}
        {data.map((run: Run) => (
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
  );
}