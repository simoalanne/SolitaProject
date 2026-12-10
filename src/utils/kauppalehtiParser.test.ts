import { expect, test } from "vitest";
import parseKauppalehtiData from "./kauppalehtiParser.ts";

test("parses millions, decimal commas, thousands separators and minus signs", () => {
  const pasted = `Taloustiedot
Liikevaihto
10 milj
12,5 milj
950 000
15 milj
18 milj
Liiketulos
1 milj
−0,5 milj
−12 000
1,5 milj
2 milj`;

  expect(parseKauppalehtiData(pasted)).toEqual({
    revenues: [10_000_000, 12_500_000, 950_000, 15_000_000, 18_000_000],
    profits: [1_000_000, -500_000, -12_000, 1_500_000, 2_000_000],
  });
});

test("returns undefined for unparseable text", () => {
  expect(parseKauppalehtiData("not financial data")).toBeUndefined();
});
