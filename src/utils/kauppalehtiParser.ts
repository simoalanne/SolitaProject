import {
  type FinancialData,
  FinancialDataSchema,
  validateInput,
} from "../../shared/schema.ts";

/**
 * Parses the financial statistics table the user copy-pasted from kauppalehti.fi.
 * @returns Revenues and profits of the last five years, or undefined if the text couldn't be parsed.
 */
const parseKauppalehtiData = (text: string): FinancialData | undefined => {
  const rows = text
    .split("\n")
    .filter((row) => row.trim() !== "")
    // Kauppalehti uses decimal commas, spaces as thousands separators and the
    // minus sign character (U+2212), none of which parseFloat understands
    .map((row) =>
      row.replaceAll(" ", "").replaceAll(",", ".").replaceAll("\u2212", "-").toLowerCase()
    );

  const fiveRowsAfter = (key: "liikevaihto" | "liiketulos") => {
    const keyIndex = rows.findIndex((row) => row.startsWith(key));
    return rows
      .slice(keyIndex + 1, keyIndex + 6)
      .map((val) =>
        // Large numbers are shown in millions
        val.endsWith("milj")
          ? parseFloat(val.replace("milj", "")) * 1_000_000
          : parseFloat(val)
      );
  };

  return (
    validateInput(
      { revenues: fiveRowsAfter("liikevaihto"), profits: fiveRowsAfter("liiketulos") },
      FinancialDataSchema
    ).input ?? undefined
  );
};

export default parseKauppalehtiData;
