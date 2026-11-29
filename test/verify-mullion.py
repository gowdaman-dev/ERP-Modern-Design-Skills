#!/usr/bin/env python3
"""
ERP Modern Design Skills Hub Verification Test Suite
Runs automated assertions against all registered design skills and enhancers:
1. Mullion Design System (tokens, 3 graphs, themes, accents, motion)
2. Animated Icons Skill (AnimateIcons primary, lucide-animated secondary, UI integration)
"""

import os
import re
import xml.etree.ElementTree as ET

WORKSPACE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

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

def test_mullion_skill(report):
    print("\n--- 1. Testing Mullion Ops Design System ---")
    mullion_dir = os.path.join(WORKSPACE_DIR, "skills", "mullion")
    skill_md = os.path.join(mullion_dir, "SKILL.md")
    tokens_file = os.path.join(mullion_dir, "references", "tokens.css")
    assets_dir = os.path.join(mullion_dir, "references", "assets")
    motion_md = os.path.join(mullion_dir, "references", "motion.md")
    overview_html = os.path.join(mullion_dir, "examples", "overview.html")

    report.assert_true(os.path.isfile(skill_md), "skills/mullion/SKILL.md exists")
    if os.path.isfile(skill_md):
        with open(skill_md) as f: content = f.read()
        report.assert_true("name: mullion" in content, "Skill is labeled 'mullion'")
        report.assert_true("Frost" in content and "Graphite" in content, "Documents Frost & Graphite dual themes")
        report.assert_true("Halftone" in content and "Ridgelines" in content and "Skyline" in content, "Documents all 3 graph architectures")
        report.assert_true("Lime" in content and "Mint" in content and "Amber" in content and "Periwinkle" in content, "Documents all 4 accents")
        report.assert_true("animated-icons" in content, "Mullion references animated-icons enhancer")

    report.assert_true(os.path.isfile(tokens_file), "tokens.css exists")
    if os.path.isfile(tokens_file):
        with open(tokens_file) as f: css = f.read()
        for s in ["--m-surface-ground", "--m-surface-stage", "--m-surface-panel", "--m-surface-card", "--m-surface-well"]:
            report.assert_true(s in css, f"Surface token '{s}' defined")
        report.assert_true('[data-theme="graphite"]' in css, "Graphite dark theme defined")
        for acc in ["lime", "mint", "amber", "periwinkle"]:
            report.assert_true(f'--m-accent-{acc}' in css or f'[data-accent="{acc}"]' in css, f"Accent '{acc}' defined")
        for ct in ["--m-chart-bar-top", "--m-chart-bar-front", "--m-chart-bar-side-top", "--m-chart-bar-cap-solid", "--m-chart-ridge-top", "--m-chart-ridge-bottom"]:
            report.assert_true(ct in css, f"Chart token '{ct}' defined")

    # Verify 3 graph SVGs
    charts = [
        ("halftone.svg", ["aHatchRdb", "aGlowRdb"]),
        ("ridgelines.svg", ["bFillRlb", "bHatchRlb"]),
        ("skyline.svg", ["cFrontRtb", "cSideRtb"])
    ]
    for fname, expected_ids in charts:
        fpath = os.path.join(assets_dir, fname)
        report.assert_true(os.path.isfile(fpath), f"Asset {fname} exists")
        if os.path.isfile(fpath):
            with open(fpath) as f: svg = f.read()
            try:
                root = ET.fromstring(svg)
                report.assert_true(root.tag.endswith("svg"), f"{fname} is valid SVG XML")
            except Exception as e:
                report.assert_true(False, f"{fname} XML error: {e}")
            for eid in expected_ids:
                report.assert_true(f'id="{eid}"' in svg, f"{fname} contains def id '{eid}'")

    report.assert_true(os.path.isfile(motion_md), "motion.md exists")
    report.assert_true(os.path.isfile(overview_html), "overview.html with 3-graph toggle exists")

def test_animated_icons_skill(report):
    print("\n--- 2. Testing Animated Icons Skill ---")
    icons_dir = os.path.join(WORKSPACE_DIR, "skills", "animated-icons")
    skill_md = os.path.join(icons_dir, "SKILL.md")
    animate_icons_md = os.path.join(icons_dir, "references", "animate-icons.md")
    lucide_animated_md = os.path.join(icons_dir, "references", "lucide-animated.md")
    ui_integration_md = os.path.join(icons_dir, "references", "ui-integration.md")
    example_html = os.path.join(icons_dir, "examples", "mullion-animated-icons.html")
    test_html = os.path.join(WORKSPACE_DIR, "test", "animated-icons.html")

    report.assert_true(os.path.isfile(skill_md), "skills/animated-icons/SKILL.md exists")
    if os.path.isfile(skill_md):
        with open(skill_md) as f: content = f.read()
        report.assert_true("name: animated-icons" in content, "Skill is labeled 'animated-icons'")
        report.assert_true("AnimateIcons" in content, "Documents AnimateIcons as primary")
        report.assert_true("lucide-animated" in content, "Documents lucide-animated as secondary")
        report.assert_true("hover" in content and "click" in content and "loop" in content, "Documents 4 trigger archetypes")

    report.assert_true(os.path.isfile(animate_icons_md), "animate-icons.md (Primary) exists")
    report.assert_true(os.path.isfile(lucide_animated_md), "lucide-animated.md (Secondary) exists")
    report.assert_true(os.path.isfile(ui_integration_md), "ui-integration.md exists")
    report.assert_true(os.path.isfile(example_html), "mullion-animated-icons.html example exists")
    report.assert_true(os.path.isfile(test_html), "test/animated-icons.html testbed exists")

def main():
    report = TestReport()
    test_mullion_skill(report)
    test_animated_icons_skill(report)

    print("\n==========================================")
    print("ERP MODERN DESIGN SKILLS HUB TEST REPORT")
    print("==========================================")
    for r in report.results:
        print(r)
    print("------------------------------------------")
    print(f"Total: {report.passed + report.failed} | Passed: {report.passed} | Failed: {report.failed}")
    print("==========================================")

    if report.failed > 0:
        exit(1)
    else:
        print("\nAll skills and assertions verified successfully!")

if __name__ == "__main__":
    main()
