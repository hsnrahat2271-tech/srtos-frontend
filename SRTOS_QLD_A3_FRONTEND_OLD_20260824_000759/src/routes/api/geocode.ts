import { createFileRoute } from "@tanstack/react-router";
import { geocodeQld } from "@/lib/gtfs.server";

export const Route = createFileRoute("/api/geocode")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const started = Date.now();
        const q = new URL(request.url).searchParams.get("q") ?? "";
        const results = await geocodeQld(q);
        const ms = Date.now() - started;
        return Response.json(
          { query: q, region: "Queensland, Australia", results, calculationMs: ms },
          {
            headers: {
              "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
              "Server-Timing": `geocode;dur=${ms}`,
              "X-SRTOS-Response-Time": `${ms}ms`,
            },
          },
        );
      },
    },
  },
});
