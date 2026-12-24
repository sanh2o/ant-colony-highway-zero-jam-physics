#!/usr/bin/env python3
"""Generate web/data/study.json for ant-colony-highway-zero-jam-physics."""
from __future__ import annotations

import json
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "web" / "data" / "study.json"

RAW_JSON = r"""{
  "meta": {
    "num": 415,
    "slug": "ant-colony-highway-zero-jam-physics",
    "title": "Why Ants Never Get Stuck in Traffic",
    "question": "Pack humans bumper-to-bumper and a highway collapses into gridlock. Pack ants to 80% density — why does flow stay flat?",
    "parent": "MargaGrid",
    "section": "V",
    "section_name": "Wild animal, insect & biomechanical engineering",
    "places": [
      "GLOBAL",
      "BR",
      "IN",
      "DE"
    ],
    "note": "Parameters from published literature, engineering standards, or exact math; scenario presets are illustrative."
  },
  "densities": [
    0.1,
    0.25,
    0.4,
    0.5,
    0.7,
    0.85,
    0.95
  ]
}"""


def main() -> None:
    data = json.loads(RAW_JSON)
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Wrote {OUT}")


if __name__ == "__main__":
    main()
