"""
Validation & Unit Test Suite for:
Superconductivity-and-Meissner-Effect
"""

from __future__ import annotations

import json
import math
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "python"))

from physics_engine import critical_field, evaluate_state  # noqa: E402


REQUIRED_FILES = [
    "README.md",
    "LICENSE",
    "index.html",
    "server.py",
    "portal/portal.css",
    "portal/portal.js",
    "portal/virtual-labs-logo.jpg",
    "experiment/aim.md",
    "experiment/experiment-name.md",
    "experiment/theory.md",
    "experiment/procedure.md",
    "experiment/references.md",
    "experiment/contributors.md",
    "experiment/pretest.json",
    "experiment/posttest.json",
    "experiment/simulation/index.html",
    "experiment/simulation/css/main.css",
    "experiment/simulation/js/main.js",
    "experiment/simulation/js/three.min.js",
    "experiment/simulation/js/OrbitControls.js",
    "pedagogy/README.md",
    "storyboard/README.md",
]


def check_structure() -> None:
    missing = [rel for rel in REQUIRED_FILES if not (ROOT / rel).is_file()]
    if missing:
        raise AssertionError(f"Missing required files: {missing}")
    print(f"[PASS] All {len(REQUIRED_FILES)} required project files exist.")


def check_quiz_json(rel_path: str) -> None:
    path = ROOT / rel_path
    data = json.loads(path.read_text(encoding="utf-8"))
    assert "questions" in data and isinstance(data["questions"], list), f"{rel_path}: missing questions"
    assert len(data["questions"]) >= 5, f"{rel_path}: expected >= 5 questions"
    for i, q in enumerate(data["questions"], start=1):
        assert "question" in q and q["question"].strip(), f"{rel_path} Q{i}: empty question"
        assert isinstance(q.get("options"), list) and len(q["options"]) >= 2, f"{rel_path} Q{i}: missing options"
        idx = q.get("correctAnswer")
        assert isinstance(idx, int) and 0 <= idx < len(q["options"]), f"{rel_path} Q{i}: invalid correctAnswer"
    print(f"[PASS] {rel_path}: valid JSON with {len(data['questions'])} questions.")


def check_physics() -> None:
    # 1. YBCO at 77 K: 0.005 T < Bc1(77 K) ~ 0.0075 T -> MEISSNER; 0.020 T -> MIXED (flux pinning)
    ybco_ln2 = evaluate_state("ybco", temp_k=77.0, b_app_t=0.005)
    assert ybco_ln2.phase == "MEISSNER"
    assert ybco_ln2.resistance_ohm == 0.0
    assert math.isclose(ybco_ln2.b_int_t, 0.0, abs_tol=1e-9)
    assert math.isclose(ybco_ln2.susceptibility_chi, -1.0, abs_tol=1e-9)
    ybco_pin = evaluate_state("ybco", temp_k=77.0, b_app_t=0.020)
    assert ybco_pin.phase == "MIXED" and ybco_pin.resistance_ohm == 0.0

    # 2. Lead (Pb) at 4.2 K: Bc(4.2) ~ 0.0527 T
    bc_pb = critical_field(0.080, 4.2, 7.19)
    assert math.isclose(bc_pb, 0.080 * (1 - (4.2 / 7.19) ** 2), rel_tol=1e-6)
    pb_norm = evaluate_state("pb", temp_k=4.2, b_app_t=0.070)
    assert pb_norm.phase == "NORMAL" and pb_norm.resistance_ohm > 0.0

    # 3. Niobium Type-II Mixed state between Bc1 and Bc2
    nb_mix = evaluate_state("nb", temp_k=4.2, b_app_t=0.200)
    assert nb_mix.phase == "MIXED" and nb_mix.resistance_ohm == 0.0

    # 4. Perfect conductor simulation traps flux
    perf = evaluate_state("pb", temp_k=4.2, b_app_t=0.020, cool_mode="perfect")
    assert perf.phase == "PERFECT_TRAPPED" and math.isclose(perf.b_int_t, 0.020, abs_tol=1e-9)

    print("[PASS] Physics assertions passed (Meissner, Bc(T), Type-II Mixed, Perfect Conductor).")


if __name__ == "__main__":
    check_structure()
    check_quiz_json("experiment/pretest.json")
    check_quiz_json("experiment/posttest.json")
    check_physics()
    print("\nALL VALIDATION CHECKS PASSED!")
