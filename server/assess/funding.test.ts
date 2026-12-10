import { describe, expect, it } from "vitest";
import baseProjectAssessmentConfig from "../config.ts";
import { getFundingHistoryForCompany } from "./funding.ts";

const assess = (businessId: string) =>
  getFundingHistoryForCompany(
    businessId,
    baseProjectAssessmentConfig.fundingHistory,
    baseProjectAssessmentConfig.thresholds.fundingHistory,
    false,
  );

describe("getFundingHistoryForCompany", () => {
  it("Should return none for a company without funding history", () => {
    expect(assess("0000000-0").result).toBe("none");
  });

  it("Should return high when every rule is unfavorable", () => {
    // Funded many times, most recently in the last couple of years
    const result = assess("2905040-7");
    expect(result.rules.every((r) => r.outcome === "unfavorable")).toBe(true);
    expect(result.result).toBe("high");
  });
});
