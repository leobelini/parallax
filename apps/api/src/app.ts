import fastify from "fastify";

export function createApp() {
  const app = fastify({
    logger: true,
  });

  app.get("/runs", async () => {
    return {
      items: [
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
      ],
    };
  });

  return app;
}