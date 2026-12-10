import { z } from "zod";
import { allSchemas } from "../shared/schema.ts";

const ref = (name: keyof typeof allSchemas) => ({
  $ref: `#/components/schemas/${name}`,
});

const jsonResponse = (name: keyof typeof allSchemas, description = "OK") => ({
  description,
  content: { "application/json": { schema: ref(name) } },
});

/** OpenAPI 3.1 document for the backend API, rendered at /api/docs. */
const openApiDoc = {
  openapi: "3.1.0",
  info: { title: "Funding Assessment Tool API", version: "1.0.0" },
  paths: {
    "/api/assess": {
      post: {
        summary:
          "Assesses how likely a project is to receive funding from Business Finland, providing detailed evaluations for each company involved as well as a weighted overall assessment for the entire project.",
        requestBody: {
          required: true,
          content: { "application/json": { schema: ref("ProjectInput") } },
        },
        responses: {
          "200": jsonResponse("ProjectOutput"),
          "400": jsonResponse(
            "ValidationErrors",
            "Bad Request - Invalid input data"
          ),
        },
      },
    },
    "/api/config": {
      get: {
        summary:
          "Fetches the configuration that the project assessment uses by default.",
        responses: { "200": jsonResponse("Configuration") },
      },
    },
    "/api/companies/by-business-id": {
      get: {
        summary: "Fetches the official name of a company given its Business ID.",
        parameters: [
          {
            name: "businessId",
            in: "query",
            required: true,
            schema: ref("BusinessId"),
            description: "The Business ID of the company to look up.",
          },
        ],
        responses: { "200": jsonResponse("CompanySuggestions") },
      },
    },
    "/api/companies/autocomplete": {
      get: {
        summary:
          "Provides autocomplete suggestions for company names based on a partial input string.",
        parameters: [
          {
            name: "partialName",
            in: "query",
            required: true,
            schema: { type: "string", minLength: 1 },
            description: "The beginning of the company name to autocomplete.",
          },
          {
            name: "limit",
            in: "query",
            required: false,
            schema: { type: "integer", default: 10 },
            description: "Maximum number of suggestions to return.",
          },
        ],
        responses: { "200": jsonResponse("CompanySuggestions") },
      },
    },
  },
  components: {
    schemas: Object.fromEntries(
      Object.entries(allSchemas).map(([name, schema]) => [
        name,
        z.toJSONSchema(schema, { unrepresentable: "any" }),
      ])
    ),
  },
};

export default openApiDoc;
