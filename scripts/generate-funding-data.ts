// Downloads the funding history CSV from Business Finland and converts it into
// server/businessFinlandFundingData.json. There is no API for the data, so the
// CSV export is triggered through browser automation.
import { writeFile } from "node:fs/promises";
import { chromium } from "playwright";
import type { FundingData } from "../server/assess/funding.ts";

const startTime = Date.now();

const fetchCsv = async (): Promise<string> => {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  await page.goto(
    "https://tietopankki.businessfinland.fi/anonymous/extensions/fundingawarded/fundingawarded.html",
    { waitUntil: "networkidle" }
  );

  // The button which has the scope needed is on the Customers tab
  await page.locator("text=Customers").click();

  const csv = await page.evaluate(async () => {
    const btn = document.querySelector("button.csv");
    // The export function lives in the Angular scope of the button. It's
    // replicated here with fetch instead of opening the file in a new tab.
    // oxlint-disable-next-line typescript/no-explicit-any
    const scope = (window as any).angular.element(btn).scope();
    const file = await scope.ext.model.exportData(
      "CSV_C",
      "/qHyperCubeDef",
      "filename",
      true
    );
    const qUrl = file.result ? file.result.qUrl : file.qUrl;
    const res = await fetch(scope.getBasePath() + qUrl);
    return res.text();
  });
  await browser.close();
  return csv;
};

const fundingData: FundingData = {};

for (const row of (await fetchCsv()).split("\n").slice(1)) {
  const fields = row.match(/(".*?"|[^",]+)(?=\s*,|\s*$)/g);
  if (!fields) continue;

  const businessId = fields[1];
  const year = Number(fields[2]);
  const amount = Number(fields[7].replace(/\s/g, ""));
  if (!year || !amount) continue;

  // It's a loan if the grant amount is zero
  const isLoan = Number(fields[3].replace(/\s/g, "")) === 0;

  (fundingData[businessId] ??= []).push({ year, amount, isLoan });
}

const outputFile = new URL(
  "../server/businessFinlandFundingData.json",
  import.meta.url
);
await writeFile(outputFile, JSON.stringify(fundingData));
console.log(
  `Data written to ${outputFile.pathname} in ${(Date.now() - startTime) / 1000}s`
);
