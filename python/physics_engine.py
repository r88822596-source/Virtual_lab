"""
Superconductivity & Meissner Effect Physics Engine for:
Superconductivity-and-Meissner-Effect
"""

from __future__ import annotations

import math
from dataclasses import dataclass, asdict
from typing import Dict, List


MATERIALS: Dict[str, dict] = {
    "ybco": {"name": "YBCO", "type": 2, "tc": 92.0, "bc0": 0.025, "bc2_0": 120.0, "lambda0_nm": 150.0, "r300": 1.8, "r_res": 0.35},
    "pb": {"name": "Lead (Pb)", "type": 1, "tc": 7.19, "bc0": 0.080, "bc2_0": 0.080, "lambda0_nm": 39.0, "r300": 1.1, "r_res": 0.05},
    "hg": {"name": "Mercury (Hg)", "type": 1, "tc": 4.15, "bc0": 0.041, "bc2_0": 0.041, "lambda0_nm": 42.0, "r300": 1.4, "r_res": 0.04},
    "nb": {"name": "Niobium (Nb)", "type": 2, "tc": 9.25, "bc0": 0.170, "bc2_0": 0.400, "lambda0_nm": 47.0, "r300": 1.25, "r_res": 0.06},
    "mgb2": {"name": "MgB2", "type": 2, "tc": 39.0, "bc0": 0.030, "bc2_0": 16.0, "lambda0_nm": 140.0, "r300": 1.35, "r_res": 0.12},
}


@dataclass
class SuperconductorState:
    material_key: str
    temp_k: float
    b_app_t: float
    phase: str
    resistance_ohm: float
    b_int_t: float
    susceptibility_chi: float
    bc1_t: float
    bc2_t: float
    london_depth_nm: float | None

    def to_dict(self) -> dict:
        return asdict(self)


def critical_field(b0: float, temp_k: float, tc: float) -> float:
    """Compute parabolic critical field Bc(T) = Bc(0)[1 - (T/Tc)^2]."""
    if temp_k >= tc:
        return 0.0
    return b0 * (1.0 - (temp_k / tc) ** 2)


def normal_resistance(mat: dict, temp_k: float) -> float:
    """Compute normal-state resistance above Tc or Bc."""
    phonon = (mat["r300"] - mat["r_res"]) * ((temp_k / 300.0) ** 1.35)
    return mat["r_res"] + phonon


def evaluate_state(
    material_key: str = "ybco",
    temp_k: float = 77.0,
    b_app_t: float = 0.020,
    cool_mode: str = "fc",
) -> SuperconductorState:
    """Evaluate superconducting phase, resistance, Meissner expulsion, and penetration depth."""
    if material_key not in MATERIALS:
        raise ValueError(f"Unknown superconductor material: {material_key}")
    mat = MATERIALS[material_key]
    bc1 = critical_field(mat["bc0"], temp_k, mat["tc"])
    bc2 = critical_field(mat["bc2_0"], temp_k, mat["tc"]) if mat["type"] == 2 else bc1

    phase = "NORMAL"
    res = normal_resistance(mat, temp_k)
    b_int = b_app_t
    chi = 0.0
    lam_nm: float | None = None

    if temp_k < mat["tc"]:
        denom = math.sqrt(max(1e-9, 1.0 - (temp_k / mat["tc"]) ** 4))
        lam_nm = mat["lambda0_nm"] / denom

        if b_app_t < bc1:
            res = 0.0
            if cool_mode == "perfect":
                phase = "PERFECT_TRAPPED"
            else:
                phase = "MEISSNER"
                b_int = 0.0
                chi = -1.0
        elif mat["type"] == 2 and b_app_t < bc2:
            res = 0.0
            if cool_mode == "perfect":
                phase = "PERFECT_TRAPPED"
            else:
                phase = "MIXED"
                frac = (b_app_t - bc1) / max(1e-9, bc2 - bc1)
                b_int = b_app_t * (frac**0.75)
                chi = -(b_app_t - b_int) / b_app_t if b_app_t > 0 else -1.0

    return SuperconductorState(
        material_key=material_key,
        temp_k=temp_k,
        b_app_t=b_app_t,
        phase=phase,
        resistance_ohm=res,
        b_int_t=b_int,
        susceptibility_chi=chi,
        bc1_t=bc1,
        bc2_t=bc2,
        london_depth_nm=lam_nm,
    )


def summarize_materials() -> List[dict]:
    """Generate a quick comparison table at 4.2 K and 77 K."""
    rows: List[dict] = []
    for k, m in MATERIALS.items():
        s4 = evaluate_state(k, 4.2, 0.02)
        s77 = evaluate_state(k, 77.0, 0.02)
        rows.append(
            {
                "material": m["name"],
                "type": m["type"],
                "tc_k": m["tc"],
                "phase_at_4_2K": s4.phase,
                "phase_at_77K": s77.phase,
            }
        )
    return rows


if __name__ == "__main__":
    print("=== Superconductivity & Meissner Effect Physics Engine ===")
    for r in summarize_materials():
        print(r)
