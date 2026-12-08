"""Check first-party text on the exported site: python3 scripts/verify-contrast.py BASE_URL.
Requires Python Playwright and its Chromium (or set CHROME to an installed executable).
"""
import os
import sys

from playwright.sync_api import sync_playwright

ROUTES = ["/", "/about", "/community", "/contact", "/faq", "/gallery",
          "/pricing", "/privacy", "/simulators", "/terms",
          "/stories/why-sim-racing-helps-real-drivers"]

AUDIT = """() => {
  // Canvas converts computed OKLCH/color-mix to sRGB before WCAG luminance math.
  const ctx = document.createElement('canvas').getContext('2d', {willReadFrequently:true});
  const rgba = color => {
    ctx.clearRect(0,0,1,1);
    ctx.fillStyle = color;
    ctx.fillRect(0,0,1,1);
    return Array.from(ctx.getImageData(0,0,1,1).data, x => x/255);
  };
  const over = (fg,bg) => fg.slice(0,3).map((x,i) => x*fg[3]+bg[i]*(1-fg[3]));
  const lum = rgb => rgb.reduce((sum,c,i) => sum + [0.2126,0.7152,0.0722][i] *
    (c <= .04045 ? c/12.92 : ((c+.055)/1.055)**2.4), 0);
  const issues = [];
  for (const el of document.querySelectorAll('body *')) {
    const text = [...el.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join('').trim();
    if (!text || !el.getClientRects().length || el.closest('svg, script, style, noscript')) continue;
    const style = getComputedStyle(el);
    if (style.visibility !== 'visible') continue;
    const layers = [];
    for (let node = el; node; node = node.parentElement) {
      const s = getComputedStyle(node);
      layers.unshift([rgba(s.backgroundColor), Number(s.opacity)]);
      if (layers[0][0][3] === 1 && layers[0][1] === 1) break;
    }
    if (layers.some(([,opacity]) => opacity === 0)) continue;
    let bg = [1,1,1];
    for (const [layer] of layers) bg = over(layer,bg);
    let fg = rgba(style.color);
    fg[3] *= layers.reduce((acc,[,opacity]) => acc*opacity, 1);
    // Gradient-clipped text is measured at each defined gradient stop.
    const stops = style.backgroundClip === 'text' && !fg[3] ?
      style.backgroundImage.match(/(?:rgba?|oklch|color)\\([^()]+\\)/g)?.map(rgba) : null;
    const ratios = (stops?.length ? stops : [fg]).map(color => {
      const values = [lum(over(color,bg)),lum(bg)].sort((a,b) => a-b);
      return (values[1]+.05)/(values[0]+.05);
    });
    const min = Math.min(...ratios);
    const size = parseFloat(style.fontSize);
    const target = size >= 24 || (size >= 18.67 && Number(style.fontWeight) >= 700) ? 3 : 4.5;
    if (min < target) issues.push(`${min.toFixed(2)} < ${target}: ${text.slice(0,90)}`);
  }
  return issues;
}"""

base = sys.argv[1].rstrip("/")
failures = set()
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.environ.get("CHROME"))
    for scheme in ("light", "dark"):
        for width in (320, 390, 1440):
            page = browser.new_page(viewport={"width": width, "height": 900}, color_scheme=scheme,
                                    reduced_motion="reduce")
            page.route(lambda url: not url.startswith(base + "/"), lambda route: route.abort())
            for path in ROUTES:
                # GitHub Pages serves extensionless routes; python -m http.server does not.
                suffix = ".html" if path != "/" and base.startswith("http://127.0.0.1:") else ""
                response = page.goto(base + path + suffix, wait_until="load")
                assert response and response.ok, f"{path}: navigation failed"
                assert page.locator("main h1").count() == 1, path
                page.evaluate("document.fonts.ready")
                if path == "/faq":
                    page.locator("main button").first.click()
                if width < 500:
                    page.locator("header button").first.click()
                for issue in page.evaluate(AUDIT):
                    failures.add((scheme, path, issue))
                if width < 500:
                    page.locator("header button").first.click()
                if path == "/gallery":
                    page.locator("main button").first.click()
                elif path == "/":
                    page.locator("main button:has(img)").first.click()
                elif path == "/community":
                    page.locator("main button").first.click()
                for issue in page.evaluate(AUDIT):
                    failures.add((scheme, path, issue))
            page.close()
for failure in sorted(failures):
    print(*failure)
if failures:
    sys.exit(1)
print(f"Contrast passed for {len(ROUTES)} routes at 320, 390 and 1440 px with light and dark OS settings.")
