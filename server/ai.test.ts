import { describe, expect, it } from "vitest";
import { generateFeedbackForCompany } from "./ai.ts";

const project =
  "Develop a large-scale solar farm to provide renewable electricity to 50,000 households.";

// Calls the real Gemini API, so it only runs when a key is available.
describe.skipIf(!process.env.GEMINI_API_KEY)("generateFeedbackForCompany", () => {
  it("Should return strong fit feedback", async () => {
    const result = await generateFeedbackForCompany(
      project,
      "A company specializing in photovoltaic panel installation, grid integration, and renewable energy maintenance.",
    );
    expect(result?.relevancy).toBe("green");
    expect(result?.clarity).toBe("green");
  });

  it("Should return weak fit feedback", async () => {
    const result = await generateFeedbackForCompany(
      project,
      "A marketing agency focused on social media campaigns for consumer brands.",
    );
    expect(result?.relevancy).toBe("red");
    expect(result?.clarity).toBe("green");
  });
});
