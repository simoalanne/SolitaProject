import { GoogleGenAI } from "@google/genai";
import { z } from "zod";
import {
  type LLMCompanyRoleAssessment,
  LLMCompanyRoleAssessmentSchema,
  type LLMProjectAssessment,
  LLMProjectAssessmentSchema,
} from "../shared/schema.ts";

// AI analysis is optional: without GEMINI_API_KEY it is skipped and the rest of
// the assessment works as usual.
const ai = process.env.GEMINI_API_KEY ? new GoogleGenAI({}) : undefined;

/**
 * Calls the Gemini API and returns its response parsed with the given schema.
 * Failures are logged and turned into `undefined` so that one failed AI call
 * doesn't fail the whole assessment.
 */
const generateContent = async <T>(
  schema: z.ZodType<T>,
  prompt: string
): Promise<T | undefined> => {
  if (!ai) return undefined;
  try {
    const response = await ai.models.generateContent({
      model: process.env.GOOGLE_GEMINI_MODEL || "gemini-flash-latest",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseJsonSchema: z.toJSONSchema(schema),
      },
    });
    return schema.parse(JSON.parse(response.text ?? ""));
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
  projectDescription: string
): Promise<LLMProjectAssessment | undefined> =>
  generateContent(
    LLMProjectAssessmentSchema,
    `Review the following business idea from a novelty and "strategic fit" perspective.
    Strategic fit means how well the project aligns with a Business Finland's goals and priorities.
    Here is the Business idea: ${projectDescription}`
  );

/** Generates feedback on how well a company fits the project. */
export const generateFeedbackForCompany = (
  overallProjectDescription: string,
  companyRoleDescription: string
): Promise<LLMCompanyRoleAssessment | undefined> =>
  generateContent(
    LLMCompanyRoleAssessmentSchema,
    `Evaluate how well the company fits into the project based on the following descriptions.
    Overall project description: ${overallProjectDescription}
    Company role description: ${companyRoleDescription}`
  );
