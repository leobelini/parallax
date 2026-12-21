import { it, expect } from "vitest";
import { createApp } from "./app";

it("returns the three fixed runs", async () => {
  const app = createApp();

  try {
    const response = await app.inject({
      method: "GET",
      url: "/runs",
    });
    expect(response.statusCode).toBe(200);
    const body = JSON.parse(response.body);
    expect(body).toBeDefined();
    expect(body.items).toHaveLength(3);

    expect(body.items).toEqual([
      {
        id: "run-001",
        name: "Nightly interest accrual (sample)",
        batchDate: "2026-12-01",
        status: "completed",
        totalDivergences: 200,
      },
      {
        id: "run-002",
        name: "Monthly statements",
        batchDate: "2026-12-02",
        status: "completed",
        totalDivergences: 2000,
      },
      {
        id: "run-003",
        name: "Full portfolio revaluation",
        batchDate: "2026-12-03",
        status: "completed",
        totalDivergences: 100000,
      },
    ]);
  } finally {
    await app.close();
  }
});
