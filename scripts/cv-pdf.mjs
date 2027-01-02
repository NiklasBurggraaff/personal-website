import { writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { PDFDocument } from "pdf-lib";
import { chromium } from "playwright-core";

const filename = "Niklas-Burggraaff-CV.pdf";

async function launchBrowser() {
    // Linux builders (including Vercel) don't need a system Chrome installation.
    if (process.platform === "linux" && process.arch === "x64") {
        const { default: bundled } = await import("@sparticuz/chromium");
        return chromium.launch({ args: bundled.args, executablePath: await bundled.executablePath() });
    }
    return chromium.launch({ channel: "chrome" });
}

async function renderCV(origin, dist) {
    const browser = await launchBrowser();
    try {
        const page = await browser.newPage();
        if (dist) {
            // Serve the built HTML and its local assets without starting a preview server.
            await page.route("**/*", (route) => {
                const url = new URL(route.request().url());
                if (url.origin !== origin) return route.abort();
                const path = url.pathname === "/cv/" ? "cv/index.html" : url.pathname.slice(1);
                return route.fulfill({ path: fileURLToPath(new URL(path, dist)) });
            });
        }
        await page.emulateMedia({ media: "print" });
        await page.goto(origin + "/cv/");
        await page.locator("#one-page-cv").waitFor();
        await page.evaluate(() => document.fonts.ready);
        const pdf = await page.pdf({ format: "A4", preferCSSPageSize: true });
        const doc = await PDFDocument.load(pdf);
        const { width, height } = doc.getPage(0).getSize();
        if (doc.getPageCount() !== 1 || Math.abs(width - 595) > 2 || Math.abs(height - 842) > 2) {
            throw new Error(`Expected one A4 CV page, got ${doc.getPageCount()} pages at ${width} × ${height} pt`);
        }
        return pdf;
    } finally {
        await browser.close();
    }
}

export default {
    name: "cv-pdf",
    hooks: {
        "astro:build:done": async ({ dir, logger }) => {
            const pdf = await renderCV("https://cv.local", dir);
            await writeFile(new URL(filename, dir), pdf);
            logger.info(`Generated ${filename} (one A4 page)`);
        },
        "astro:server:setup": ({ server }) => {
            server.middlewares.use("/" + filename, async (_req, res, next) => {
                try {
                    const origin = new URL(server.resolvedUrls.local[0]).origin;
                    const pdf = await renderCV(origin);
                    res.setHeader("Content-Type", "application/pdf");
                    res.end(pdf);
                } catch (error) {
                    next(error);
                }
            });
        },
    },
};
