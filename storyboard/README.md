## Storyboard

Experiment: Superconductivity and the Meissner Effect

### 1. Story Outline

This 3D Virtual Lab guides physics and engineering students from classical metallic conduction down into the cryogenic quantum regime of **Superconductivity**. Using a 3D Cryostat Stage with liquid-nitrogen ($77\text{ K}$) and liquid-helium ($4.2\text{ K}$) cooling presets, learners observe electrical resistance collapse abruptly to zero at $T_c$ and witness the **Meissner–Ochsenfeld Effect** actively expelling magnetic field lines from a superconducting disc.

By contrasting **Type-I** ($\text{Hg}, \text{Pb}$) and **Type-II** ($\text{Nb}, \text{MgB}_2, \text{YBCO}$) materials across $T$ and $B_{\text{app}}$, students explore why Type-I materials snap cleanly to the normal state at $B_c$ whereas Type-II materials enter a **Mixed Abrikosov Vortex State** that enables rock-steady **3D magnetic levitation**.

### 2. Story

#### 2.1 Set the Visual Stage Description:
The 3D viewport shows a cryogenic laboratory bench featuring an insulated cutaway Dewar / Cold-Finger Pedestal with shimmering cryogenic vapor below $100\text{ K}$, a central Superconducting Specimen Disc with a glowing rim screening current in the Meissner phase, and a floating red/blue **NdFeB Permanent Magnet (N/S)** suspended above it, surrounded by dynamic **3D Magnetic Field Lines** and (in Type-II Mixed State) quantized **Abrikosov Vortex Flux Tubes**.

#### 2.2 Set User Objectives & Goals:
The learner aims to determine $T_c$, verify $B_c(T) = B_c(0)[1-(T/T_c)^2]$, confirm Field-Cooled flux expulsion, contrast $M\text{–}H$ curves for Type-I vs. Type-II superconductors, and achieve stable 3D magnet levitation.

#### 2.3 Set the Pathway Activities:
1. Measure $R(T)$ across $T_c$ for YBCO and Lead.
2. Cool Lead in an external field (FC mode) to witness active Meissner flux expulsion.
3. Sweep $B_{\text{app}}$ past $B_c$ (Lead) and across $B_{c1} \to B_{c2}$ (Niobium) to observe vortex penetration.
4. Record states into the Observation Table and export CSV.

##### 2.4 Set Challenges and Questions/Complexity/Variations in Questions:
- Compare why YBCO levitates in Liquid Nitrogen ($77\text{ K}$) while Lead and Niobium require Liquid Helium ($4.2\text{ K}$).
- Explain why a hypothetical perfect conductor fails to reproduce the Field-Cooled Meissner transition.

##### 2.5 Allow pitfalls:
- Raising $T \ge T_c$ or $B_{\text{app}} \ge B_c(T)$ causes immediate quenching back to the Normal state and drops the levitating magnet onto the cold stage.

##### 2.6 Conclusion:
Students review their $R\text{–}T$, $B\text{–}T$, and $M\text{–}H$ plots, export their Observation CSV, and complete the 10-question Posttest.

##### 2.7 Equations/formulas:
1. Critical Field: $B_c(T) = B_c(0)[1 - (T/T_c)^2]$
2. London Penetration: $B(x) = B_0 e^{-x/\lambda_L}$, $\lambda_L(T) = \lambda_L(0)/\sqrt{1 - (T/T_c)^4}$
3. Perfect Diamagnetism: $\mathbf{B}_{\text{int}} = \mu_0(\mathbf{H} + \mathbf{M}) = 0 \implies \chi = -1$

### 3. Flowchart
Start $\rightarrow$ Pretest $\rightarrow$ Select Material (Type-I / Type-II) &amp; Cooling Mode (ZFC / FC) $\rightarrow$ Sweep $T$ &amp; $B_{\text{app}}$ $\rightarrow$ Observe 3D Field Expulsion / Vortices / Levitation &amp; Plots $\rightarrow$ Record Table &amp; Export CSV $\rightarrow$ Posttest.

### 4. Mindmap
Central Node: *Superconductivity &amp; Meissner Effect* $\rightarrow$ Signatures ($R=0$, $\chi=-1$), Models (London $\lambda_L$, Parabolic $B_c(T)$, Abrikosov Vortices), Apparatus (3D Cryostat, SC Disc, NdFeB Magnet, Field Lines), Assessments (Pretest, Posttest).

### 5. Storyboard
Scene 1: Normal-state cryostat &amp; flux penetration. Scene 2: Cooling below $T_c$ — $R=0$, Meissner field expulsion, &amp; magnet liftoff. Scene 3: Type-II Mixed Vortex State &amp; flux pinning. Scene 4: Quench above $B_c / T_c$ &amp; phase-diagram analysis.
