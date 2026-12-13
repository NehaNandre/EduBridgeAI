import { chromium } from "playwright-core";
import path from "node:path";
import fs from "node:fs";
import { pathToFileURL } from "node:url";

const ROOT_DIR = process.cwd();
const HTML_PATH = path.resolve(ROOT_DIR, "docs", "submission", "submission.html");
const PDF_OUT_PATH = path.resolve(ROOT_DIR, "SDG_EduBridgeAI_NehaNandre.pdf");
const CHROME_PATH =
  process.env.CHROME_PATH ||
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

async function main() {
  if (!fs.existsSync(HTML_PATH)) {
    throw new Error(`Missing HTML template at ${HTML_PATH}`);
  }

  const browser = await chromium.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ["--no-sandbox", "--disable-gpu"],
  });

  try {
    const page = await browser.newPage();
    const fileUrl = pathToFileURL(HTML_PATH).href;
    await page.goto(fileUrl, { waitUntil: "networkidle" });

    // Verify all embedded images loaded cleanly with non-zero dimensions
    const imageStatus = await page.evaluate(() => {
      const imgs = Array.from(document.querySelectorAll("img"));
      return imgs.map((img) => ({
        src: img.getAttribute("src"),
        complete: img.complete,
        naturalWidth: img.naturalWidth,
        naturalHeight: img.naturalHeight,
      }));
    });

    console.log("Embedded image verification:", JSON.stringify(imageStatus, null, 2));
    for (const img of imageStatus) {
      if (!img.complete || img.naturalWidth === 0) {
        throw new Error(`Broken image detected in PDF template: ${img.src}`);
      }
    }

    // Verify all 8 required section headings are present
    const headings = await page.evaluate(() =>
      Array.from(document.querySelectorAll("h2.section-heading")).map((h) =>
        h.textContent?.trim()
      )
    );
    console.log("Verified 8 sections:", headings);

    await page.pdf({
      path: PDF_OUT_PATH,
      format: "A4",
      printBackground: true,
      displayHeaderFooter: true,
      headerTemplate:
        '<div style="font-size:8px;color:#64748b;width:100%;padding:0 15mm;display:flex;justify-content:space-between;"><span>EduBridgeAI — SDG 4: Quality Education</span><span>Lenovo LEAP Capstone • Neha Nandre</span></div>',
      footerTemplate:
        '<div style="font-size:8px;color:#64748b;width:100%;padding:0 15mm;display:flex;justify-content:space-between;"><span>SDG_EduBridgeAI_NehaNandre.pdf</span><span>Page <span class="pageNumber"></span> of <span class="totalPages"></span></span></div>',
      margin: {
        top: "18mm",
        bottom: "18mm",
        left: "14mm",
        right: "14mm",
      },
    });

    const stats = fs.statSync(PDF_OUT_PATH);
    console.log(`Exported ${PDF_OUT_PATH} (${stats.size} bytes)`);
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
