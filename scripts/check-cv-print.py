"""Print the built CV with Chrome and check its A4 layout."""

import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import subprocess
from tempfile import TemporaryDirectory
from threading import Thread

from pypdf import PdfReader


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--chrome", default="google-chrome")
    parser.add_argument("--output", type=Path, help="Save the verified CV for download")
    args = parser.parse_args()

    dist = Path(__file__).resolve().parents[1] / "dist"
    if not (dist / "cv" / "index.html").is_file():
        raise SystemExit("Run pnpm build before checking the printed CV.")

    handler = partial(SimpleHTTPRequestHandler, directory=dist)
    with TemporaryDirectory() as directory, ThreadingHTTPServer(
        ("127.0.0.1", 0), handler
    ) as server:
        pdf = Path(directory) / "cv.pdf"
        thread = Thread(target=server.serve_forever)
        thread.start()
        try:
            subprocess.run(
                [
                    args.chrome,
                    "--headless",
                    "--disable-gpu",
                    "--no-pdf-header-footer",
                    f"--user-data-dir={Path(directory) / 'profile'}",
                    f"--print-to-pdf={pdf}",
                    f"http://127.0.0.1:{server.server_port}/cv/",
                ],
                check=True,
                timeout=60,
            )
        finally:
            server.shutdown()
            thread.join()

        if not pdf.is_file():
            raise SystemExit("Chrome did not produce a CV PDF.")

        reader = PdfReader(pdf)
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

        row_count = (dist / "cv" / "index.html").read_text().count('class="editor-line')
        if not row_count or numbers != list(range(1, row_count + 1)):
            raise SystemExit(f"Expected {row_count} numbered CV rows, got {numbers}.")

        if args.output:
            args.output.write_bytes(pdf.read_bytes())

    print("CV prints on one A4 page.")


if __name__ == "__main__":
    main()
