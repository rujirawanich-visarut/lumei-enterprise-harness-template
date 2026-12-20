#!/usr/bin/env python3
"""
Pack an Immutable Kernel + Swappable Domain Cartridge into a single 100% offline HTML file.
Uses Python 3 standard library only (zero external dependencies).

Usage:
  python3 scripts/pack_harness.py --all
  python3 scripts/pack_harness.py --cartridge blank --out dist/blank-enterprise-harness.html
  python3 scripts/pack_harness.py --cartridge erm-decision-aid
"""
import argparse
import base64
import hashlib
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
KERNEL_DIR = ROOT / "kernel"
CARTRIDGES_DIR = ROOT / "cartridges"
DIST_DIR = ROOT / "dist"


def extract_page_title(cartridge_js: str, fallback: str) -> str:
    m = re.search(r'title\s*:\s*"([^"]+)"', cartridge_js)
    return m.group(1) if m else fallback


def pack_optional_assets(cartridge_dir: Path) -> str:
    assets_dir = cartridge_dir / "assets"
    if not assets_dir.is_dir():
        return "// No raster assets bundled (Pure Inline SVG mode)"
    bundle = {}
    for p in sorted(assets_dir.glob("*.webp")):
        b64 = base64.b64encode(p.read_bytes()).decode("ascii")
        bundle[p.stem] = f"data:image/webp;base64,{b64}"
    if not bundle:
        return "// No raster assets bundled (Pure Inline SVG mode)"
    payload = json.dumps(bundle, ensure_ascii=False, separators=(",", ":"))
    return f"Object.assign(window.HARNESS_ASSETS, {payload});"


def build_cartridge(cartridge_name: str, out_path: Path | None = None) -> tuple[Path, str]:
    c_dir = CARTRIDGES_DIR / cartridge_name
    c_file = c_dir / "cartridge.js"
    if not c_file.is_file():
        raise FileNotFoundError(f"Cartridge not found: {c_file}")

    shell_html = (KERNEL_DIR / "shell.html").read_text(encoding="utf-8")
    theme_css = (KERNEL_DIR / "theme.css").read_text(encoding="utf-8").replace("\r\n", "\n").strip()
    kernel_js = (KERNEL_DIR / "kernel.js").read_text(encoding="utf-8").replace("\r\n", "\n").strip()
    cartridge_js = c_file.read_text(encoding="utf-8").replace("\r\n", "\n").strip()

    # Deterministic SHA-256 over canonical normalized cartridge source (verified in browser by Pure-JS SHA-256)
    rules_sha256 = hashlib.sha256(cartridge_js.encode("utf-8")).hexdigest()
    title = extract_page_title(cartridge_js, cartridge_name)
    assets_bundle = pack_optional_assets(c_dir)

    # Escape </script defensively inside JS blocks
    safe_cartridge = cartridge_js.replace("</script", "<\\/script")
    safe_kernel = kernel_js.replace("</script", "<\\/script")

    html = shell_html
    html = html.replace("__PAGE_TITLE__", f"{title} — Offline Neuro-Symbolic Harness")
    html = html.replace("__RULES_SHA256__", rules_sha256)
    html = html.replace("/* __THEME_CSS__ */", theme_css)
    html = html.replace("/* __ASSETS_BUNDLE__ */", assets_bundle)
    html = html.replace("/* __CARTRIDGE_JS__ */", safe_cartridge)
    html = html.replace("/* __KERNEL_JS__ */", safe_kernel)

    DIST_DIR.mkdir(parents=True, exist_ok=True)
    if out_path is None:
        filename = "blank-enterprise-harness.html" if cartridge_name == "blank" else f"{cartridge_name}.html"
        out_path = DIST_DIR / filename
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(html, encoding="utf-8")
    return out_path, rules_sha256


def main() -> None:
    parser = argparse.ArgumentParser(description="Pack Enterprise Harness single-file HTML")
    parser.add_argument("--cartridge", help="Cartridge folder name under cartridges/")
    parser.add_argument("--out", help="Optional custom output HTML path")
    parser.add_argument("--all", action="store_true", help="Pack every cartridge under cartridges/")
    args = parser.parse_args()

    targets = []
    if args.all or not args.cartridge:
        targets = sorted([p.name for p in CARTRIDGES_DIR.iterdir() if p.is_dir() and (p / "cartridge.js").is_file()])
    else:
        targets = [args.cartridge]

    for name in targets:
        custom_out = Path(args.out) if (args.out and len(targets) == 1) else None
        out_file, sha = build_cartridge(name, custom_out)
        kb = out_file.stat().st_size / 1024
        print(f"Packed [{name}] -> {out_file.relative_to(ROOT)} ({kb:.1f} KB) | SHA-256: {sha[:12]}")


if __name__ == "__main__":
    main()
