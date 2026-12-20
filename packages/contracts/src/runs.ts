type RunStatus = "completed" | "running"  | "failed";

interface Run {
  id: string;
  name: string;
  batchDate: string;
  status: RunStatus;
  totalDivergences: number;
}

export { RunStatus, Run };