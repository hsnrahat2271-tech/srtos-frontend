import { createFileRoute } from "@tanstack/react-router";
import { buildLiveBoard } from "@/lib/gtfs.server";

export const Route = createFileRoute("/api/live")({
  server: {
    handlers: {
      GET: async () => {
        const started = Date.now();
        const board = await buildLiveBoard();
        const ms = Date.now() - started;
        return Response.json(
          { ...board, calculationMs: ms },
          {
            headers: {
              "Cache-Control": "public, s-maxage=20, stale-while-revalidate=40",
              "Server-Timing": `live;dur=${ms}`,
              "X-SRTOS-Response-Time": `${ms}ms`,
            },
          },
        );
      },
    },
  },
});
