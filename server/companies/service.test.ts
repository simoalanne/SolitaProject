import { describe, it, expect } from "vitest";
import { autoCompleteCompanyName, distance, getCompanyNameFromBusinessId } from "./service.ts";

describe("getCompanyNameFromBusinessId", () => {
  it("Should find Nokia Oyj with Business ID", async () => {
    const businessId = "0112038-9";
    const result = await getCompanyNameFromBusinessId(businessId);
    expect(result[0]?.name).toBe("Nokia Oyj");
  });

  it("Should return emptry array if Business ID was invalid", async () => {
    const businessIdId = "en ole toimiva id";
    const result = await getCompanyNameFromBusinessId(businessIdId);
    expect(result.length).toBe(0);
  });
});

describe("autoCompleteCompanyName", () => {
  it("Should autocomplete Nokia Oyj", async () => {
    const partialName = "Nokia";
    const limit = 1;
    const result = await autoCompleteCompanyName(partialName, limit);
    expect(result[0].name).toBe("Nokia Oyj");
  });
});

describe("distance", () => {
  it("Should count single character edits", () => {
    expect(distance("kitten", "sitting")).toBe(3);
    expect(distance("", "abc")).toBe(3);
    expect(distance("nokia", "nokia")).toBe(0);
    expect(distance("solita", "solitas")).toBe(1);
  });
});
