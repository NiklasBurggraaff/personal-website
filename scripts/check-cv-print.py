"""Check the build-generated PDF and both links to it in Chrome and WebKit."""

from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from io import BytesIO
from pathlib import Path
from threading import Thread

from playwright.sync_api import sync_playwright
from pypdf import PdfReader


def check_pdf(pdf, row_count):
    reader = PdfReader(BytesIO(pdf))
    if len(reader.pages) != 1:
        raise SystemExit(f"Expected one CV page, got {len(reader.pages)}.")

    page = reader.pages[0]
    width, height = float(page.mediabox.width), float(page.mediabox.height)
    if abs(width - 595.28) > 2 or abs(height - 841.89) > 2:
        raise SystemExit(f"Expected portrait A4, got {width:.1f} × {height:.1f} pt.")

    # PDF extraction can insert spaces between individual glyphs.
    numbers = []

    def collect_numbers(value, _cm, tm, _font, _size):
        digits = "".join(value.split())
        # Standalone years can also extract with a zero x-coordinate.
        if tm[4] < 20 and digits.isdigit() and int(digits) <= row_count:
            numbers.append(int(digits))

    text = "".join(page.extract_text(visitor_text=collect_numbers).split())
    entries = ("91.5%medianaccuracy.", "OxfordSummerCourses", "LeidenUniversity", "Mar2018")
    if not all(entry in text for entry in entries) or "DownloadCV" in text:
        raise SystemExit("Expected the final CV entry and no download button in print.")

    if not row_count or numbers != list(range(1, row_count + 1)):
        raise SystemExit(f"Expected {row_count} numbered CV rows, got {numbers}.")


def check_links(browser, base):
    pdf_url = base + "Niklas-Burggraaff-CV.pdf"
    page = browser.new_page()
    page.set_default_timeout(10000)
    page.goto(base + "cv/")
    rows = page.locator("#one-page-cv .editor-line").count()
    response = page.request.get(pdf_url)
    assert response.ok and response.headers["content-type"] == "application/pdf"
    check_pdf(response.body(), rows)

    with page.expect_request(pdf_url):
        page.get_by_role("link", name="Download CV").click()
    page.close()

    page = browser.new_page()
    page.goto(base)
    page.locator('[aria-controls="spelling-suggestions"]').click()
    with page.expect_request(pdf_url):
        page.get_by_role("link", name="Remember me").click()
    page.close()


def main():
    dist = Path(__file__).resolve().parents[1] / "dist"
    if not (dist / "cv" / "index.html").is_file():
        raise SystemExit("Run pnpm build before checking the printed CV.")

    handler = partial(SimpleHTTPRequestHandler, directory=dist)
    with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server, sync_playwright() as pw:
        thread = Thread(target=server.serve_forever)
        thread.start()
        try:
            for engine, options in [(pw.chromium, {"channel": "chrome"}), (pw.webkit, {})]:
                with engine.launch(**options) as browser:
                    check_links(browser, f"http://127.0.0.1:{server.server_port}/")
                    print(engine.name, "CV PDF and both links passed")
        finally:
            server.shutdown()
            thread.join()


if __name__ == "__main__":
    main()
