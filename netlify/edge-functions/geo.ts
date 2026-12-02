import type { Context } from "@netlify/edge-functions";

export default async (_request: Request, context: Context) => {
  return Response.json(
    {
      country: context.geo?.country?.code ?? null,
      countryName: context.geo?.country?.name ?? null,
    },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
};
