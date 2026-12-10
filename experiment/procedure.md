# Procedure

## Apparatus Overview (3D Cryogenic Lab)
1. Open the **Simulation** tab to enter the 3D Cryogenic Superconductivity Lab containing:
   - A **Cryostat Cold Stage** cooled via Liquid Helium ($4.2\text{ K}$) or Liquid Nitrogen ($77\text{ K}$).
   - A mounted **Superconducting Specimen Disc** (switchable among $\text{Hg}$, $\text{Pb}$, $\text{Nb}$, $\text{MgB}_2$, and $\text{YBCO}$).
   - A **Neodymium (NdFeB) Permanent Magnet** above the sample with dynamic **3D Magnetic Field Lines ($\mathbf{B}$)**, **Screening Current Ring**, and **Abrikosov Vortex Tubes** (in Type-II mixed state).
   - Live analysis plots: **R vs. T**, **B–T Phase Diagram**, and **M vs. H**.

---

## Part A: Zero Resistance & Critical Temperature ($T_c$) Measurement
2. Select **Material: YBCO ($\text{YBa}_2\text{Cu}_3\text{O}_{7-\delta}$)**, set **Applied Magnetic Field** $B_{\text{app}} = 0.01\text{ T}$, and start at **Temperature** $T = 130\text{ K}$ (Normal State).
3. Gradually lower $T$ toward $77\text{ K}$ (Liquid Nitrogen preset) and observe the **R vs. T** plot:
   - Above $92\text{ K}$, resistance drops nearly linearly with decreasing $T$.
   - At $T_c = 92.0\text{ K}$, resistance plunges abruptly to **$0.0000\ \Omega$**.
   - Note that cryogenic vapor begins condensing around the cold stage and the **NdFeB Magnet lifts off into 3D levitation**!
4. Repeat the $T$-sweep for **Lead ($\text{Pb}$, $T_c = 7.19\text{ K}$)** and **Mercury ($\text{Hg}$, $T_c = 4.15\text{ K}$)** using the **LHe ($4.2\text{ K}$)** preset.

---

## Part B: Meissner Flux Expulsion (ZFC vs. FC Test)
5. Set **Cooling Mode: Field-Cooled (FC)** on **Lead ($\text{Pb}$)** with $B_{\text{app}} = 0.030\text{ T}$ and $T = 12\text{ K}$ (Normal State). Observe the 3D magnetic field lines passing straight through the disc ($B_{\text{int}} = B_{\text{app}}$).
6. Cool the sample below $T_c$ (e.g., to $4.2\text{ K}$). Observe how the **3D field lines actively bow outward and evacuate the disc interior** ($B_{\text{int}} = 0.000\text{ T}$, $\chi = -1.00$), accompanied by the glowing **persistent screening current ring**—confirming the **Meissner Effect** (unlike a hypothetical perfect conductor, which would trap the initial flux).
7. Log readings across temperatures in the **Observation Table** to track $\lambda_L(T)$ growth as $T \to T_c^-$.

---

## Part C: Critical Magnetic Field ($B_c$) & Type-I vs. Type-II Comparison
8. Keep **Lead ($\text{Pb}$, Type-I)** at $T = 4.2\text{ K}$. Increase $B_{\text{app}}$ slowly from $0.00\text{ T}$ toward $0.08\text{ T}$.
   - Watch the **B–T Phase Diagram** and **M vs. H** plot.
   - As soon as $B_{\text{app}} \ge B_c(4.2\text{ K}) \approx 0.053\text{ T}$, superconductivity collapses abruptly, field lines snap back through the disc, $R$ jumps to normal, and the levitating magnet drops!
9. Switch **Material** to **Niobium ($\text{Nb}$, Type-II)** at $T = 4.2\text{ K}$ and sweep $B_{\text{app}}$ from $0.02\text{ T}$ to $0.40\text{ T}$:
   - Below $B_{c1}(4.2\text{ K})$: pure **Meissner State**.
   - Between $B_{c1}$ and $B_{c2}$: observe quantized **Abrikosov Flux Vortices** penetrating the disc in 3D (**Mixed State**) while $R = 0$ and pinned levitation remains stable!
   - Above $B_{c2}$: transition to the **Normal State**.

---

## Part D: Data Logging & CSV Export
10. Record at least 5 operating states spanning Meissner, Mixed, and Normal regimes using **Record Reading**, verify the phase transitions on the plots, and click **CSV** to export your laboratory dataset.
