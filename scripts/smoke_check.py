#!/usr/bin/env python3
"""Fast, dependency-free smoke checks for the DC vs WIZKAS web and Android shell."""

from __future__ import annotations

import json
import re
import sys
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
ANDROID_NS = "http://schemas.android.com/apk/res/android"
errors: list[str] = []


class PageAudit(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.ids: set[str] = set()
        self.references: list[tuple[str, str]] = []
        self.buttons = 0
        self.canvases = 0
        self.scripts = 0
        self.game_link = False

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        values = dict(attrs)
        element_id = values.get("id")
        if element_id:
            self.ids.add(element_id)
        self.buttons += tag == "button"
        self.canvases += tag == "canvas"
        self.scripts += tag == "script"
        if tag == "a" and values.get("href") == "game/game.html":
            self.game_link = True
        for attribute in ("src", "href", "poster"):
            value = values.get(attribute)
            if value:
                self.references.append((attribute, value))


def fail(message: str) -> None:
    errors.append(message)


def check_local_references(page_path: Path, audit: PageAudit) -> int:
    local_count = 0
    for attribute, value in audit.references:
        parsed = urlsplit(value)
        if not value or parsed.scheme or value.startswith(("/", "#")):
            continue
        relative_path = unquote(parsed.path)
        if not relative_path:
            continue
        target = (page_path.parent / relative_path).resolve()
        try:
            target.relative_to(ROOT)
        except ValueError:
            fail(f"{page_path.relative_to(ROOT)}: {attribute} escapes the repository: {value[:120]}")
            continue
        if not target.is_file():
            fail(f"{page_path.relative_to(ROOT)}: missing local {attribute}: {value[:120]}")
            continue
        if target.stat().st_size == 0:
            fail(f"{page_path.relative_to(ROOT)}: empty local {attribute}: {value[:120]}")
            continue
        local_count += 1
    return local_count


def main() -> int:
    index_path = ROOT / "index.html"
    game_path = ROOT / "game/game.html"
    index_source = index_path.read_text(encoding="utf-8")
    game_source = game_path.read_text(encoding="utf-8")

    index_audit = PageAudit()
    index_audit.feed(index_source)
    if not index_audit.game_link:
        fail("Landing page no longer links to game/game.html")
    if check_local_references(index_path, index_audit) < 2:
        fail("Landing page is missing its local game poster or launch resources")

    game_audit = PageAudit()
    game_audit.feed(game_source)
    for element_id in ("stage", "screen-menu", "screen-select", "selectPrompt", "charGrid"):
        if element_id not in game_audit.ids:
            fail(f"Game UI is missing required element id={element_id!r}")
    if game_audit.canvases < 1:
        fail("Game canvas was not found")
    if game_audit.buttons < 6:
        fail("Expected the existing menu and game controls to be present")
    if game_audit.scripts < 1:
        fail("Game startup script was not found")
    for selector in ("btn-arcade", "btn-versus", "charGrid"):
        if selector not in game_source:
            fail(f"Game startup/selection code is missing {selector!r}")
    for game_contract in (
        "const RANDOM_POOL = Object.freeze(['mistikwiz', 'crater', 'dcb', 'dcr']);",
        "CHAR[RANDOM_POOL[Math.floor(Math.random() * RANDOM_POOL.length)]]",
        "prefers-reduced-motion: reduce",
        "setAttribute('role', 'button')",
        "setAttribute('aria-disabled'",
        "const selectedCard = grid.querySelectorAll('.char-card')[state.focus];",
        "selectedCard?.focus();",
        "function shouldDeferKeyboardToControl(target)",
        "if (shouldDeferKeyboardToControl(e.target)) return;",
    ):
        if game_contract not in game_source:
            fail(f"Game accessibility/selection contract is missing {game_contract!r}")
    if game_source.count("if (shouldDeferKeyboardToControl(e.target)) return;") != 2:
        fail("Both input and global game handlers must defer to native controls")
    prevent_keys_match = re.search(r"const PREVENT_KEYS = new Set\(\[([^\]]*)\]\);", game_source)
    if not prevent_keys_match or "'tab'" in prevent_keys_match.group(1):
        fail("Tab must preserve native browser focus navigation")
    if check_local_references(game_path, game_audit) < 3:
        fail("Game page is missing expected local audio/image resources")

    routes_path = ROOT / "game/manus-routes.json"
    try:
        routes = json.loads(routes_path.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as error:
        fail(f"Game routes JSON is invalid: {error}")
        routes = {}
    if not routes.get("routes"):
        fail("Game routes JSON contains no routes")

    for asset_dir in (ROOT / "game/assets", ROOT / "game/sprites"):
        assets = [path for path in asset_dir.rglob("*") if path.is_file() and path.name != ".gitkeep"]
        if not assets:
            fail(f"No game resources found under {asset_dir.relative_to(ROOT)}")
        for asset in assets:
            if asset.stat().st_size == 0:
                fail(f"Empty game resource: {asset.relative_to(ROOT)}")

    gradle_file = (ROOT / "android/app/build.gradle").read_text(encoding="utf-8")
    if 'from("$rootDir/../game")' not in gradle_file or "dependsOn('syncGameAssets')" not in gradle_file:
        fail("Android preBuild must continue copying the web game and its resources into app assets")

    manifest_root = ET.parse(ROOT / "android/app/src/main/AndroidManifest.xml").getroot()
    if manifest_root.findall("uses-permission"):
        fail("Android manifest declares a permission; review it before expanding app access")
    application = manifest_root.find("application")
    if application is None or application.get(f"{{{ANDROID_NS}}}usesCleartextTraffic") != "false":
        fail("Android cleartext traffic must remain disabled")

    activity_source = (ROOT / "android/app/src/main/java/com/dcg0/dcvswiz/MainActivity.java").read_text(encoding="utf-8")
    for required_security_setting in (
        "setJavaScriptEnabled(true)",
        "setDomStorageEnabled(true)",
        "setAllowFileAccessFromFileURLs(false)",
        "setAllowUniversalAccessFromFileURLs(false)",
        "MIXED_CONTENT_NEVER_ALLOW",
        "/android_asset/game.html",
        "shouldOverrideUrlLoading",
    ):
        if required_security_setting not in activity_source:
            fail(f"Android WebView configuration is missing {required_security_setting!r}")

    for workflow_path in sorted((ROOT / ".github/workflows").glob("*.yml")):
        for line_number, line in enumerate(workflow_path.read_text(encoding="utf-8").splitlines(), start=1):
            match = re.match(r"\s*uses:\s*(\S+)", line)
            if not match:
                continue
            action_ref = match.group(1)
            if action_ref.startswith("./"):
                continue
            if not re.fullmatch(r"[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+(?:/[A-Za-z0-9_.-]+)*@[0-9a-fA-F]{40}", action_ref):
                fail(
                    f"{workflow_path.relative_to(ROOT)}:{line_number}: GitHub Actions must be pinned to a full SHA: {action_ref}"
                )

    if errors:
        print("Smoke checks failed:")
        for error in errors:
            print(f"- {error}")
        return 1

    print(
        "Smoke checks passed: landing page, game menu/selection, local resource references, "
        "Android asset sync, WebView hardening, manifest permissions, and SHA-pinned GitHub Actions."
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
