import { z } from "zod";
import {
  type LLMCompanyRoleAssessment,
  LLMCompanyRoleAssessmentSchema,
  type LLMProjectAssessment,
  LLMProjectAssessmentSchema,
} from "../shared/schema.ts";

/**
 * AI analysis uses any OpenAI compatible chat completions API, configured with
 * the optional AI_BASE_URL, AI_API_KEY and AI_MODEL environment variables.
 * The base URL defaults to OpenAI's API. When neither the base URL nor the API
 * key is set, AI analysis is skipped and the rest of the assessment works as usual.
 */
const aiConfig = () => {
  const { AI_BASE_URL: baseUrl, AI_API_KEY: apiKey, AI_MODEL: model } = process.env;
  if (!baseUrl && !apiKey) return undefined;
  return {
    url: `${(baseUrl || "https://api.openai.com/v1").replace(/\/+$/, "")}/chat/completions`,
    apiKey,
    model,
  };
};

/**
 * Asks the model for JSON matching the schema and returns it parsed. Failures
 * are logged and turned into `undefined` so that one failed AI call doesn't
 * fail the whole assessment.
 */
const generateContent = async <T>(schema: z.ZodType<T>, prompt: string): Promise<T | undefined> => {
  const config = aiConfig();
  if (!config) return undefined;
  const { $schema: _, ...jsonSchema } = z.toJSONSchema(schema);
  try {
    const response = await fetch(config.url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(config.apiKey && { Authorization: `Bearer ${config.apiKey}` }),
      },
      body: JSON.stringify({
        ...(config.model && { model: config.model }),
        messages: [
          { role: "system", content: "Respond only with JSON that matches the given schema." },
          { role: "user", content: prompt },
        ],
        response_format: {
          type: "json_schema",
          json_schema: { name: "response", strict: true, schema: jsonSchema },
        },
      }),
    });
    if (!response.ok) {
      throw new Error(`${response.status} ${response.statusText}: ${await response.text()}`);
    }
    const completion: { choices: { message: { content: string } }[] } = await response.json();
    return schema.parse(JSON.parse(completion.choices[0].message.content));
  } catch (error) {
    console.error("AI generation error:", error);
    return undefined;
  }
};

// The project feedback is generated once per project and the role feedback once
// per company in the consortium. These could be combined into fewer calls, but
// then context length limits must be taken into account.

/** Generates feedback on the novelty and strategic fit of the project. */
export const generateFeedback = (
  projectDescription: string,
): Promise<LLMProjectAssessment | undefined> =>
  generateContent(
    LLMProjectAssessmentSchema,
    `Review the following business idea from a novelty and "strategic fit" perspective.
    Strategic fit means how well the project aligns with a Business Finland's goals and priorities.
    Here is the Business idea: ${projectDescription}`,
  );

/** Generates feedback on how well a company fits the project. */
export const generateFeedbackForCompany = (
  overallProjectDescription: string,
  companyRoleDescription: string,
): Promise<LLMCompanyRoleAssessment | undefined> =>
  generateContent(
    LLMCompanyRoleAssessmentSchema,
    `Evaluate how well the company fits into the project based on the following descriptions.
    Overall project description: ${overallProjectDescription}
    Company role description: ${companyRoleDescription}`,
  );
