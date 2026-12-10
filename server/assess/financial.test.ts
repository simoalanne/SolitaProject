import { describe, it, expect } from "vitest";
import { getFinancialRiskForCompany } from "./financial.ts";
import baseProjectAssessmentConfig from "../config.ts";

describe("getFinancialRiskForCompany", () => {
  it("Should return n/a for no financial data", () => {
    const data = {
      financialData: undefined,
      budget: 1000,
    };

    const result = getFinancialRiskForCompany(
      data as any,
      baseProjectAssessmentConfig.financialRisk,
      baseProjectAssessmentConfig.thresholds.financialRisk,
    );

    expect(result.result).toBe("n/a");
  });

  it("should return high for unrealistic budget", () => {
    const data = {
      financialData: {
        revenues: [100, 120, 130],
        profits: [10, 12, 13],
      },
      budget: 10000,
    };
    const result = getFinancialRiskForCompany(
      data as any,
      baseProjectAssessmentConfig.financialRisk,
      baseProjectAssessmentConfig.thresholds.financialRisk,
    );
    expect(result.result).toBe("high");
    expect(result.rawScore).toBe(0);
  });

  it("should return n/a for startup/R&D driven company", () => {
    const data = {
      isStartupOrRDDriven: true,
      financialData: {
        revenues: [100, 120, 130],
        profits: [10, 12, 13],
      },
      budget: 1000,
    };

    const result = getFinancialRiskForCompany(
      data as any,
      baseProjectAssessmentConfig.financialRisk,
      baseProjectAssessmentConfig.thresholds.financialRisk,
    );
    expect(result.result).toBe("n/a");
  });

  it("Should return 'low' for good financials", () => {
    const data = {
      financialData: {
        revenues: [100, 120, 150, 130, 140],
        profits: [10, 12, 15, 13, 14],
      },
      budget: 50,
    };

    const result = getFinancialRiskForCompany(
      data as any,
      baseProjectAssessmentConfig.financialRisk,
      baseProjectAssessmentConfig.thresholds.financialRisk,
    );

    expect(result).toBeTruthy();
    expect(result.result).toBe("low");
  });

  it("Should return 'medium' for somewhat risky financials", () => {
    const data = {
      financialData: {
        revenues: [100, 100, 100, 100, 100],
        profits: [3, 2, 0, 5, 2],
      },
      budget: 50,
    };

    const result = getFinancialRiskForCompany(
      data as any,
      baseProjectAssessmentConfig.financialRisk,
      baseProjectAssessmentConfig.thresholds.financialRisk,
    );

    expect(result).toBeTruthy();
    expect(result.result).toBe("medium");
  });

  it("Should return 'high' for risky financials", () => {
    const data = {
      financialData: {
        revenues: [100, 90, 80, 70, 60],
        profits: [0, -2, -3, -2, -1],
      },
    };

    const result = getFinancialRiskForCompany(
      data as any,
      baseProjectAssessmentConfig.financialRisk,
      baseProjectAssessmentConfig.thresholds.financialRisk,
    );

    expect(result).toBeTruthy();
    expect(result.result).toBe("high");
  });
});
