"""Exercise both CV print actions in Chrome and WebKit against the built site."""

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
        if tm[4] < 20 and digits.isdigit():
            numbers.append(int(digits))

    text = "".join(page.extract_text(visitor_text=collect_numbers).split())
    if "91.5%medianaccuracy." not in text or "DownloadCV" in text:
        raise SystemExit("Expected the final CV entry and no download button in print.")

    if not row_count or numbers != list(range(1, row_count + 1)):
        raise SystemExit(f"Expected {row_count} numbered CV rows, got {numbers}.")


def check_print(browser, base, remember):
    page = browser.new_page()
    page.set_default_timeout(10000)
    # Intercept the native dialog so we can inspect the page that requested it.
    page.add_init_script("""
        window.printCalls = [];
        window.print = () => window.printCalls.push(document.fonts.status);
    """)
    if remember:
        page.goto(base)
        page.locator('[aria-controls="spelling-suggestions"]').click()
        page.get_by_role("link", name="Remember me", exact=False).click()
    else:
        page.goto(base + "cv/")
        page.get_by_role("button", name="Download CV").click()

    page.wait_for_function("window.printCalls.length > 0")
    assert page.url == base + "cv/", page.url
    assert page.evaluate("window.printCalls") == ["loaded"]

    # WebKit cannot export paginated PDFs. Measure the entire print layout
    # at A4 size, allowing 20 mm per edge for printer margins and headers.
    page.emulate_media(media="print")
    page.set_viewport_size({"width": 642, "height": 971})
    page.evaluate("document.fonts.ready")
    assert page.locator("#download-cv").is_hidden()
    assert page.locator("#one-page-cv address").is_visible()
    rows = page.locator("#one-page-cv .editor-line")
    assert rows.last.is_visible()
    size = page.evaluate("[document.documentElement.scrollWidth, document.documentElement.scrollHeight]")
    assert size == [642, 971], f"Print layout exceeds A4 printable area: {size}"
    if browser.browser_type.name == "webkit":
        # Stress the narrower content area seen in the iPhone A4 preview.
        page.set_viewport_size({"width": 540, "height": 800})
        size = page.evaluate("[document.documentElement.scrollWidth, document.documentElement.scrollHeight]")
        assert size == [540, 800], f"Mobile print layout overflows: {size}"
    if browser.browser_type.name == "chromium":
        check_pdf(page.pdf(format="A4", prefer_css_page_size=True), rows.count())
        page.add_style_tag(content="@page { size: Letter; }")
        letter = PdfReader(BytesIO(page.pdf(format="Letter", prefer_css_page_size=True)))
        assert len(letter.pages) == 1, "Expected one page on US Letter"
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
                    for remember in (False, True):
                        check_print(browser, f"http://127.0.0.1:{server.server_port}/", remember)
                        print(engine.name, "Remember me" if remember else "Download CV", "passed")
        finally:
            server.shutdown()
            thread.join()


if __name__ == "__main__":
    main()
