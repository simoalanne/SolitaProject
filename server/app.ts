import express, { type Request, type Response } from "express";
import { z } from "zod";
import {
  businessIdSchema,
  ProjectInputSchema,
  validateInput,
} from "../shared/schema.ts";
import assessProject from "./assess/service.ts";
import {
  autoCompleteCompanyName,
  getCompanyNameFromBusinessId,
} from "./companies/service.ts";
import baseProjectAssessmentConfig from "./config.ts";
import openApiDoc from "./openapi.ts";

/**
 * Wraps a route handler so that it only runs when the request body or query
 * matches the given schema. Responds with 400 and the validation errors otherwise.
 */
const validated =
  <T>(
    schema: z.ZodType<T>,
    key: "body" | "query",
    handler: (data: T, res: Response) => Promise<unknown> | unknown
  ) =>
  async (req: Request, res: Response) => {
    const result = validateInput(req[key], schema);
    if (result.errors) {
      res.status(400).json({ errors: result.errors });
      return;
    }
    await handler(result.input, res);
  };

const app = express();
app.use(express.json());

app.post(
  "/api/assess",
  validated(ProjectInputSchema, "body", async (input, res) => {
    res.json(await assessProject(input));
  })
);

// Frontend reads the default configuration from here so that its defaults are
// always in sync with the backend's.
app.get("/api/config", (_, res) => {
  res.json(baseProjectAssessmentConfig);
});

app.get(
  "/api/companies/by-business-id",
  validated(
    z.object({ businessId: businessIdSchema }),
    "query",
    async ({ businessId }, res) => {
      res.json({ companies: await getCompanyNameFromBusinessId(businessId) });
    }
  )
);

app.get(
  "/api/companies/autocomplete",
  validated(
    z.object({
      partialName: z.string().min(1),
      limit: z.coerce.number().int().positive().default(10),
    }),
    "query",
    async ({ partialName, limit }, res) => {
      res.json({ companies: await autoCompleteCompanyName(partialName, limit) });
    }
  )
);

app.get("/api/openapi.json", (_, res) => {
  res.json(openApiDoc);
});

app.get("/api/docs", (_, res) => {
  res.type("html").send(`<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>${openApiDoc.info.title}</title>
    <link rel="stylesheet" href="https://unpkg.com/swagger-ui-dist@5/swagger-ui.css" />
  </head>
  <body>
    <div id="swagger-ui"></div>
    <script src="https://unpkg.com/swagger-ui-dist@5/swagger-ui-bundle.js"></script>
    <script>SwaggerUIBundle({ url: "/api/openapi.json", dom_id: "#swagger-ui" });</script>
  </body>
</html>`);
});

export default app;
