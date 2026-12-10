# Theory

## 1. Zero Electrical Resistance & Critical Temperature ($T_c$)
In a normal conductor (such as Copper), electrical resistance decreases gradually on cooling due to reduced electron-phonon scattering and saturates at a finite **residual resistance ($R_0$)** caused by lattice impurities and defects. By contrast, in a **superconductor** (discovered by H. Kamerlingh Onnes in Mercury at $4.15\text{ K}$ in 1911), Cooper electron pairs form below a sharp **critical temperature ($T_c$)**, enabling frictionless charge transport with strictly **zero DC resistance**:

$$R(T) = 0 \quad \text{for } T < T_c \text{ and } B < B_c(T)$$

---

## 2. The Meissner–Ochsenfeld Effect (1933)
Superconductivity is **not** simply infinite conductivity ($\sigma \to \infty$). By Faraday's law $\nabla \times \mathbf{E} = -\partial \mathbf{B}/\partial t$, a hypothetical *perfect conductor* cooled in an external magnetic field (**Field-Cooled, FC**) would trap the pre-existing magnetic flux inside ($\partial \mathbf{B}/\partial t = 0 \Rightarrow \mathbf{B}_{\text{int}} = \mathbf{B}_{\text{app}}$).

In contrast, Walther Meissner and Robert Ochsenfeld discovered that a **real superconductor actively expels magnetic flux** from its interior regardless of whether it was cooled in zero field (**ZFC**) or in a finite field (**FC**):

$$\mathbf{B}_{\text{int}} = \mu_0(\mathbf{H} + \mathbf{M}) = 0 \implies \mathbf{M} = -\mathbf{H}, \qquad \chi = \frac{\mathbf{M}}{\mathbf{H}} = -1$$

Thus, a superconductor in the Meissner state is an ideal **perfect diamagnet** ($\chi = -1$), sustained by dissipationless **persistent screening supercurrents** flowing within a thin surface layer.

---

## 3. London Equations & Penetration Depth ($\lambda_L$)
Fritz and Heinz London (1935) explained flux expulsion phenomenologically. Combining $\mathbf{J}_s = -\frac{n_s e^2}{m}\mathbf{A}$ with Maxwell's $\nabla \times \mathbf{B} = \mu_0 \mathbf{J}_s$ yields the **London equation**:

$$\nabla^2 \mathbf{B} = \frac{1}{\lambda_L^2} \mathbf{B}, \qquad \lambda_L = \sqrt{\frac{m}{\mu_0 n_s e^2}}$$

For a semi-infinite planar superconductor ($x \ge 0$), an applied parallel field decays exponentially into the surface:

$$B(x) = B_0 \, e^{-x/\lambda_L}$$

According to the two-fluid model, superfluid density varies as $n_s(T)/n_s(0) \approx 1 - (T/T_c)^4$, so the **London penetration depth** diverges as $T \to T_c^-$:

$$\lambda_L(T) = \frac{\lambda_L(0)}{\sqrt{1 - (T/T_c)^4}}$$

---

## 4. Critical Magnetic Field ($B_c$) & Phase Diagram
Applying a sufficiently strong magnetic field destroys superconductivity. For **Type-I** superconductors, the critical field $B_c(T)$ follows the empirical **parabolic law**:

$$B_c(T) = B_c(0)\left[1 - \left(\frac{T}{T_c}\right)^2\right]$$

For **Type-II** superconductors (where the Ginzburg–Landau parameter $\kappa = \lambda_L / \xi > 1/\sqrt{2}$), two critical fields exist:
- **Below $B_{c1}(T)$:** Pure **Meissner State** ($\mathbf{B}_{\text{int}} = 0$, $\chi = -1$).
- **Between $B_{c1}(T)$ and $B_{c2}(T)$:** **Mixed (Shubnikov / Abrikosov Vortex) State** — magnetic flux penetrates in discrete quantized tubes (**fluxoids**), each carrying one flux quantum $\Phi_0 = \frac{h}{2e} \approx 2.068 \times 10^{-15}\text{ Wb}$, surrounded by circulating supercurrents.
- **Above $B_{c2}(T)$:** **Normal State** (superconductivity destroyed).

| Material | Type | $T_c$ ($\text{K}$) | $B_c(0)$ or $B_{c1}(0)$ ($\text{T}$) | $B_{c2}(0)$ ($\text{T}$) | $\lambda_L(0)$ ($\text{nm}$) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Mercury (Hg)** | Type-I | $4.15$ | $0.041$ | — | $42$ |
| **Lead (Pb)** | Type-I | $7.19$ | $0.080$ | — | $39$ |
| **Niobium (Nb)** | Type-II | $9.25$ | $0.170$ | $0.40$ | $47$ |
| **$\text{MgB}_2$** | Type-II | $39.0$ | $0.030$ | $16.0$ | $140$ |
| **YBCO ($\text{YBa}_2\text{Cu}_3\text{O}_{7-\delta}$)** | Type-II (High-$T_c$) | $92.0$ | $0.025$ | $120.0$ | $150$ |

---

## 5. Magnetic Levitation & Flux Pinning
When a permanent magnet (e.g., NdFeB) approaches a Type-I superconductor, induced Meissner screening currents produce an image-dipole repulsive force balancing gravity ($F_z = mg$), causing levitation (though unstable against lateral slip without a concave dish). In a **Type-II superconductor** like **YBCO** cooled with **liquid nitrogen ($77\text{ K} < 92\text{ K}$)**, quantized **Abrikosov vortices** become pinned at crystal defects (**flux pinning / quantum locking**), providing both vertical lift and lateral restoring stiffness for rock-steady 3D levitation!
