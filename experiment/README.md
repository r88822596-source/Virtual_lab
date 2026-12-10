# Experiment Overview

## Superconductivity and the Meissner Effect

### 1. Project Summary
| Attribute | Details |
| :--- | :--- |
| **Experiment Title** | Superconductivity and the Meissner Effect |
| **Format** | Virtual Labs Phase-3 Repository (`ph3-exp-template`) |
| **Simulation Engine** | Three.js (r128 WebGL) + Two-Fluid / London / Ginzburg–Landau Models + Python API |
| **Materials Modeled** | Type-I (Hg, Pb) and Type-II (Nb, $\text{MgB}_2$, YBCO High-$T_c$ Ceramic) |

### 2. Core Phenomena Demonstrated
1. **Zero Electrical Resistance:** Sharp transition from normal Bloch–Grüneisen resistance to $\rho = 0\ \Omega\cdot\text{m}$ below $T_c$.
2. **Meissner–Ochsenfeld Flux Expulsion:** Active expulsion of magnetic flux lines ($\mathbf{B}_{\text{int}} = 0$, $\chi = -1$) when cooled below $T_c$ in a field (distinguishing a true superconductor from a hypothetical perfect conductor).
3. **Type-I vs. Type-II Behavior:** Complete flux expulsion up to $B_c(T)$ in Type-I vs. **Mixed Abrikosov Vortex State** ($B_{c1}(T) < B < B_{c2}(T)$) enabling stable **3D quantum magnetic levitation** in Type-II superconductors like YBCO.
4. **London Penetration Depth ($\lambda_L(T)$):** Exponential magnetic field decay $B(x) = B_0 e^{-x/\lambda_L}$ near the surface.
