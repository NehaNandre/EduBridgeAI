import { chromium } from "playwright-core";
import path from "node:path";
import fs from "node:fs";

const BASE_URL = process.env.BASE_URL || "http://127.0.0.1:3000";
const OUT_DIR = path.resolve(process.cwd(), "docs", "screenshots");
const CHROME_PATH =
  process.env.CHROME_PATH ||
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const browser = await chromium.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ["--no-sandbox", "--disable-gpu"],
  });

  try {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 920 },
      deviceScaleFactor: 2,
    });
    const page = await context.newPage();

    // 1. Dashboard Overview
    await page.goto(BASE_URL, { waitUntil: "networkidle" });
    await page.waitForSelector("text=Course & Topic Mastery Tracker");
    await page.waitForTimeout(300);
    await page.screenshot({
      path: path.join(OUT_DIR, "01-dashboard-overview.png"),
      fullPage: false,
    });
    console.log("Captured 01-dashboard-overview.png");

    // 2. AI Study Tutor Interaction (submit a real query to /api/tutor)
    await page.getByRole("button", { name: "AI Study Tutor" }).click();
    await page.waitForSelector("#tutor-question-input");
    await page
      .locator("#tutor-question-input")
      .fill("How do 1NF, 2NF, 3NF, and BCNF remove database anomalies?");
    await page.getByRole("button", { name: "Explain", exact: true }).click();
    await page.waitForSelector("text=Database Normalization (1NF to BCNF)");
    await page.waitForTimeout(300);
    await page.screenshot({
      path: path.join(OUT_DIR, "02-ai-study-tutor.png"),
      fullPage: false,
    });
    console.log("Captured 02-ai-study-tutor.png");

    // 3. Personalized Resource Recommender + Low-Bandwidth Mode ON
    await page.getByRole("button", { name: "Resources" }).click();
    await page.waitForSelector("text=Personalized Resource Recommender");
    const headerLowBwBtn = page.locator("header button", {
      hasText: "Low-Bandwidth:",
    });
    await headerLowBwBtn.click();
    await page.waitForSelector("text=Low-Bandwidth Ranking Active:");
    await page.waitForTimeout(300);
    await page.screenshot({
      path: path.join(OUT_DIR, "03-recommender-low-bandwidth.png"),
      fullPage: false,
    });
    console.log("Captured 03-recommender-low-bandwidth.png");
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
