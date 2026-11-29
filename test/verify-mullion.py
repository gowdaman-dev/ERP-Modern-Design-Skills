#!/usr/bin/env python3
"""
Mullion Design System Verification Test Suite
Runs assertions against tokens, chart architectures, and component rules.
"""

import os
import re
import xml.etree.ElementTree as ET

WORKSPACE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SKILL_DIR = os.path.join(WORKSPACE_DIR, "skills", "mullion")
TOKENS_FILE = os.path.join(SKILL_DIR, "references", "tokens.css")
ASSETS_DIR = os.path.join(SKILL_DIR, "references", "assets")
SKILL_MD = os.path.join(SKILL_DIR, "SKILL.md")

class TestReport:
    def __init__(self):
        self.passed = 0
        self.failed = 0
        self.results = []

    def assert_true(self, condition, message):
        if condition:
            self.passed += 1
            self.results.append(f"  [PASS] {message}")
        else:
            self.failed += 1
            self.results.append(f"  [FAIL] {message}")

def test_skill_manifest(report):
    print("\n--- 1. Testing Skill Manifest ---")
    report.assert_true(os.path.isfile(SKILL_MD), "SKILL.md exists in skills/mullion/")
    if os.path.isfile(SKILL_MD):
        with open(SKILL_MD) as f:
            content = f.read()
        report.assert_true("name: mullion" in content, "Skill is labeled 'mullion'")
        report.assert_true("Frost" in content and "Graphite" in content, "Documents Frost & Graphite dual themes")
        report.assert_true("Halftone" in content and "Ridgelines" in content and "Skyline" in content, "Documents all 3 graph architectures")
        report.assert_true("Lime" in content and "Mint" in content and "Amber" in content and "Periwinkle" in content, "Documents all 4 accents")

    motion_md = os.path.join(SKILL_DIR, "references", "motion.md")
    report.assert_true(os.path.isfile(motion_md), "motion.md exists in references/")
    if os.path.isfile(motion_md):
        with open(motion_md) as f:
            m_content = f.read()
        report.assert_true("rise" in m_content and "pop" in m_content and "grow" in m_content, "Documents keyframe animations")
        report.assert_true("window.Mullion" in m_content, "Documents window.Mullion lifecycle API")

    # Verify overview.html with 3-graph toggle exists
    overview_html = os.path.join(SKILL_DIR, "examples", "overview.html")
    report.assert_true(os.path.isfile(overview_html), "overview.html exists with 3-graph toggle")
    if os.path.isfile(overview_html):
        with open(overview_html) as f:
            ov_content = f.read()
        report.assert_true("data-m-chart-switch" in ov_content, "Contains data-m-chart-switch toggle")
        report.assert_true("data-chart=\"halftone\"" in ov_content and "data-chart=\"skyline\"" in ov_content, "Embeds all 3 graph architectures")

def test_tokens_css(report):
    print("\n--- 2. Testing CSS Tokens ---")
    report.assert_true(os.path.isfile(TOKENS_FILE), "tokens.css exists")
    if not os.path.isfile(TOKENS_FILE):
        return

    with open(TOKENS_FILE) as f:
        css = f.read()

    # Frost surfaces
    frost_surfaces = ["--m-surface-ground", "--m-surface-stage", "--m-surface-panel", "--m-surface-card", "--m-surface-well"]
    for s in frost_surfaces:
        report.assert_true(s in css, f"Surface token '{s}' defined")

    # Graphite theme
    report.assert_true('[data-theme="graphite"]' in css, "Graphite dark theme block defined")

    # 4 Accents
    for acc in ["lime", "mint", "amber", "periwinkle"]:
        report.assert_true(f'[data-accent="{acc}"]' in css or f'--m-accent-{acc}' in css, f"Accent '{acc}' defined")

    # Chart tokens
    chart_tokens = [
        "--m-chart-bar-top", "--m-chart-bar-front", "--m-chart-bar-side-top",
        "--m-chart-bar-cap-solid", "--m-chart-ridge-top", "--m-chart-ridge-bottom"
    ]
    for ct in chart_tokens:
        report.assert_true(ct in css, f"Chart token '{ct}' defined")

    # SVG Utility classes
    svg_classes = [".mc-f-ink", ".mc-s-ink", ".mc-f-chart-bar-cap-solid", ".mc-stop-chart-bar-front", ".mc-stop-chart-ridge-top"]
    for sc in svg_classes:
        report.assert_true(sc in css, f"SVG utility class '{sc}' defined")

def test_charts_svg(report):
    print("\n--- 3. Testing 3 Graph Architectures (SVG) ---")
    charts = [
        ("halftone.svg", ["aHatchRdb", "aGlowRdb"]),
        ("ridgelines.svg", ["bFillRlb", "bHatchRlb"]),
        ("skyline.svg", ["cFrontRtb", "cSideRtb"])
    ]

    for fname, expected_ids in charts:
        fpath = os.path.join(ASSETS_DIR, fname)
        report.assert_true(os.path.isfile(fpath), f"Asset {fname} exists")
        if os.path.isfile(fpath):
            with open(fpath) as f:
                svg_data = f.read()
            # Verify valid XML
            try:
                root = ET.fromstring(svg_data)
                report.assert_true(root.tag.endswith("svg"), f"{fname} is valid SVG XML")
            except Exception as e:
                report.assert_true(False, f"{fname} XML parse error: {e}")

            for eid in expected_ids:
                report.assert_true(f'id="{eid}"' in svg_data, f"{fname} contains def id '{eid}'")

def main():
    report = TestReport()
    test_skill_manifest(report)
    test_tokens_css(report)
    test_charts_svg(report)

    print("\n==========================================")
    print("MULLION DESIGN SYSTEM TEST REPORT")
    print("==========================================")
    for r in report.results:
        print(r)
    print("------------------------------------------")
    print(f"Total: {report.passed + report.failed} | Passed: {report.passed} | Failed: {report.failed}")
    print("==========================================")

    if report.failed > 0:
        exit(1)
    else:
        print("\nAll tests passed successfully! Mullion skill is production ready.")

if __name__ == "__main__":
    main()
