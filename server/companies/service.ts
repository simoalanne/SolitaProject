import type { CompanySuggestion } from "../../shared/schema.ts";

type Company = {
  businessId: { value: string };
  names: { name: string }[];
};

type YtjApiResponse = {
  totalResults: number;
  companies: Company[];
};

/** Levenshtein distance: the number of single character edits between the strings. */
export const distance = (a: string, b: string) => {
  let previous = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const current = [i];
    for (let j = 1; j <= b.length; j++) {
      current[j] = Math.min(
        previous[j] + 1,
        current[j - 1] + 1,
        previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
    }
    previous = current;
  }
  return previous[b.length];
};

const baseUrl = "https://avoindata.prh.fi/opendata-ytj-api/v3/companies";

/**
 * Fetches the company name for a given business ID.
 * @param businessId - The business ID of the company
 * @returns List with single matched company or empty list if not found
 */
export const getCompanyNameFromBusinessId = async (
  businessId: string,
): Promise<CompanySuggestion[]> => {
  const data = await fetch(`${baseUrl}?businessId=${businessId}`);
  const transformed = transformApiResponse(await data.json(), "");
  const name = transformed[0]?.name;
  return name ? [{ businessId, name }] : [];
};

/**
 * Autocompletes company names based on a partial name.
 * @param partialName - The beginning of the company name to autocomplete
 * @param limit - Maximum number of results to return
 * @returns List of matched companies
 */
export const autoCompleteCompanyName = async (partialName: string, limit: number) => {
  // there is no limit param in the API so the results are sliced manually
  const data = await fetch(`${baseUrl}?name=${encodeURIComponent(partialName)}`);
  const transformed = transformApiResponse(await data.json(), partialName);
  return transformed.slice(0, limit);
};

/**
 * Transforms the YTJ API response into a list of matched companies sorted by
 * name similarity to the target name.
 * @param json - YTJ API response
 * @param targetName - The name to compare against for sorting
 * @returns List of matched companies
 */
const transformApiResponse = (json: YtjApiResponse, targetName: string): CompanySuggestion[] => {
  if (json.totalResults === 0) return [];
  const target = targetName.toLowerCase().trim();
  return (
    json.companies
      .map((company) => ({
        businessId: company.businessId.value,
        name: company.names[0].name,
      }))
      .map((company) => {
        const normalized = company.name.toLowerCase().trim();
        return {
          company,
          startsWithTarget: normalized.startsWith(target),
          distance: distance(normalized, target),
          length: normalized.length,
        };
      })
      // Names starting with the target first, then the closest by Levenshtein
      // distance, then the shortest
      .sort(
        (a, b) =>
          Number(b.startsWithTarget) - Number(a.startsWithTarget) ||
          a.distance - b.distance ||
          a.length - b.length,
      )
      .map(({ company }) => company)
  );
};
