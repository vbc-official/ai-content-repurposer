#!/usr/bin/env python3
"""Python CLI runner for ai-content-repurposer."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "slug": "ai-content-repurposer",
  "title": "AI Content Repurposer - Turn one long-form article, video, or report into 10+ platform-native content assets | Chuyển hóa một nội dung dài thành hơn 10 định dạng đăng đa kênh mạng xã hội",
  "description": "Turn one long-form article, video, or report into 10+ platform-native content assets. Chuyển hóa một nội dung dài thành hơn 10 định dạng đăng đa kênh mạng xã hội. Target: Content Teams, Solo Creators / Đội nội dung, Nhà sáng tạo.",
  "prompts": [
    "Converting a blog post, YouTube script, whitepaper, or podcast transcript into a full week of social content",
    "Adapting one core thesis into LinkedIn posts, X/Threads threads, Instagram/Facebook carousels, short-form video scripts, and email newsletters",
    "Maintaining consistent omnichannel presence for founders or lean marketing teams with limited time"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
}""")


def build_template() -> Dict[str, str]:
    return {field: "" for field in SKILL_SPEC["requiredFields"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    missing: List[str] = []
    present: List[str] = []
    for field in SKILL_SPEC["requiredFields"]:
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    return {"slug": SKILL_SPEC["slug"], "ready": len(missing) == 0, "present": present, "missing": missing}


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    args = parser.parse_args()
    if args.template:
        Path(args.template).write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        return 0
    if args.validate:
        report = validate_payload(json.loads(Path(args.validate).read_text(encoding="utf-8")))
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    print(json.dumps({"slug": SKILL_SPEC["slug"], "title": SKILL_SPEC["title"], "fields": SKILL_SPEC["requiredFields"]}, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
