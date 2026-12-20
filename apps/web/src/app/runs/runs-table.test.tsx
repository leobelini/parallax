import { render, screen,within } from "@testing-library/react";
import { expect, it } from "vitest";
import { RunsTable } from "./runs-table";

const mockData = [
  {
    id: "1",
    name: "Run 1",
    batchDate: "2024-06-01",
    status: "completed" as const,
    totalDivergences: 0,
  },
  {
      id: "2",
      name: "Run 2",
      batchDate: "2024-06-02",
      status: "completed" as const,
      totalDivergences: 1,
    },
    {
      id: "3",
      name: "Run 3",
      batchDate: "2024-06-03",
      status: "completed" as const,
      totalDivergences: 2,
    }
];

it("renders the runs table with data", () => {
  render(<RunsTable data={mockData} />);
  expect(screen.getByRole("cell", { name: "Run 1" })).toBeTruthy();
});

it("renders the runs table with no data", () => {
  render(<RunsTable data={[]} />);
  expect(screen.getByRole("cell", { name: "No runs found" })).toBeTruthy();
});

it("renders the runs table with multiple rows", () => {
  render(<RunsTable data={mockData} />);

  mockData.forEach((run) => {
    const row = screen.getByRole("row", { name: new RegExp(run.name) });
    const cells = within(row).getAllByRole("cell");
    expect(cells).toHaveLength(5); 

    expect(cells[0]?.textContent).toBe(run.id);

    expect(cells[1]?.textContent).toBe(run.name);
    
    expect(cells[2]?.textContent).toBe(run.batchDate);

    expect(cells[3]?.textContent).toBe(run.status);

    expect(cells[4]?.textContent).toBe(run.totalDivergences.toString());
    
    
  });
});