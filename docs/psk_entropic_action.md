# PSK: The Entropic Action
## An interpretive synthesis and research direction

**Author of framework:** M. L. Kopit
**This note:** drafted 2026-07-14 as an AI-assisted re-reading of the v43 treatise and the PSK 3.x development docs, prompted by comparison with G. Bianconi, *Gravity from Entropy* (arXiv:2408.14391v7).
**Status:** interpretation and proposed formalism. Claims are tagged **[established in PSK docs]**, **[reframing]**, or **[conjecture]**. Nothing here is peer reviewed.

---

## 0. Why this note exists

PSK development paused around December 2025 with an honest open item recorded in three places (treatise "Derivation Scaffold", `psk_3_complete_framework.md` Part IX, `psk_3_1_development.md`):

> *Given uniform densification and volume preservation, seek the governing field equation whose equilibrium solution yields the wake profile. Open item: specify an equation of state or action.*

The wake `∇ρ = −GMρ₀/c²r² r̂` was adopted as an ansatz constrained by observation, not derived from a variational principle. This note argues that **the variational principle was already latent in PSK's own equations**, that it is an *entropic* action, and that naming it (a) closes the open item, (b) unifies Part III (gravity) with Part XVII (hydrodynamics), and (c) gives PSK a clean, defensible position relative to the current entropic-gravity literature. It also disciplines sign and normalization bookkeeping that the ansatz approach left loose.

---

## 1. What PSK is (synthesis)

One postulate: **space densifies uniformly and isotropically at rate c.** `dρ/dt = H₀ρ`. Time is that densification; space is flat 3D Euclidean; there is no spacetime manifold and no curvature, only a scalar **spatial density field** `ρ(x,t)` over flat space. Everything else is meant to be a geometric consequence.

The fundamental object is therefore a **scalar density field**, not a metric. This is the single most important structural fact about PSK and the hinge of everything below.

### 1.1 The derived chain, and its current standing

| Element | Form | Standing |
|---|---|---|
| Postulate | `dρ/dt = H₀ρ` | axiom |
| Volume preservation | `V(t)ρ(t) = V₀ρ₀` | axiom (matter maintains proper volume) |
| Density → metric map | `g_tt = −ρ∞/ρ`, `g_rr = ρ/ρ∞` | **[established]** constitutive choice |
| Continuity / field eq | `∂ρ/∂t + ∇·(ρv) = H₀ρ − σδ³(r)` | **[established]** (3.1) |
| Flow closure | `v = −D ∇ρ/ρ = −D ∇ln ρ`, D set by c | **[established]** (3.1 §1.5) |
| Wake gradient | `∇ρ = −GMρ₀/c²r² r̂` | adopted as ansatz / steady-state solution |
| GR equivalence | Christoffel symbols = Schwarzschild | **[established]** (3.3), via the metric map |
| Strong coupling scale G_k | `G_k = c²r_n/m_n` | number fits; **origin unresolved** (3.1 §3.4) |

The chain is real and mostly self-consistent. Two things are missing at the foundation: the wake is *asserted* rather than *derived*, and the constitutive relations carry loose signs (see §5.1). Both are fixed by §3.

---

## 2. The observation, in one line

PSK's gravitational potential is a relative entropy.

From the established flow closure and `a = −∇Φ`:

```
a = c² ∇ρ/ρ = c² ∇ln(ρ/ρ∞)   ⟹   Φ(x) = −c² ln( ρ(x)/ρ∞ )
```

The quantity `ln(ρ/ρ∞)` is the **pointwise surprisal** (log-likelihood ratio, relative-entropy density) of the density field against the uniform background. So in PSK the Newtonian potential is not merely *derived from* an entropic quantity; it *is* the relative-entropy density, one line below the postulate. **[reframing]**

This is a sharper reading than "gravity is emergent/entropic" in the Jacobson-Verlinde-Padmanabhan sense. Those derive Einstein's equations from thermodynamics of horizons. PSK identifies the potential itself with a surprisal of a literal density field.

---

## 3. The entropic action

### 3.1 The functional

Define the free energy / Kullback-Leibler relative entropy of the density field against the background:

```
F[ρ] = ∫ [ ρ ln(ρ/ρ∞) − ρ + ρ∞ ] dV        (Bregman / unnormalized KL)
```

The `−ρ + ρ∞` terms make `F` well-defined and non-negative for an *unnormalized* positive density (PSK's `ρ` is a coordinate density, not a probability, so this matters). `F ≥ 0`, with `F = 0` iff `ρ ≡ ρ∞`. Its variational derivative is clean:

```
δF/δρ = ln(ρ/ρ∞)
```

### 3.2 The wake is entropy gradient flow **[reframing]**

The Wasserstein (mass-transport) gradient flow of `F` is

```
∂ρ/∂t = ∇·( ρ ∇ δF/δρ ) = ∇·( ρ ∇ln(ρ/ρ∞) ) = ∇·(∇ρ) = ∇²ρ
```

which is exactly the established continuity equation with `v = −D∇ln ρ` (flux `ρv = −D∇ρ`, Fick's law). This is the Jordan-Kinderlehrer-Otto theorem: **Fokker-Planck dynamics are the gradient flow of relative entropy.** PSK's wake dynamics already are this; they were simply unnamed.

`F` is the Lyapunov function: absent matter, the field relaxes monotonically to `ρ∞` (an H-theorem, and the PSK arrow of time made rigorous). Matter is a *source* sustaining a steady deviation.

### 3.3 The wake profile, now derived

Steady state with a compact matter source, near field (`H₀` term negligible):

```
D∇²ρ = σ δ³(r)   ⟹   ρ(r) = ρ∞ + A/r   ⟹   ∇ρ = −(A/r²) r̂
```

The inverse square falls out because `ρ` is the Green's function of the Laplacian, and Poisson's equation is the Euler-Lagrange equation of `F` (its quadratic core). Matching the potential:

```
Φ = −c² ln(ρ/ρ∞) ≈ −c² (A/ρ∞) / r   ≡   −GM/r   ⟹   A = GMρ∞/c²
∇ρ = −(GMρ∞/c²) r̂/r²                                       ✓  the Kopit gradient
```

The wake profile is no longer an ansatz. It is the steady state of the entropy gradient flow, and the coefficient is fixed by requiring the potential to be Newtonian. **[reframing]** This is the missing derivation the treatise flagged.

### 3.4 Fisher information fuses Part III and Part XVII **[reframing]**

Add the natural gradient term, the Fisher information of the density:

```
I[ρ] = ∫ |∇ρ|²/ρ dV = ∫ ρ |∇ln ρ|² dV = (1/D²) ∫ ρ |v|² dV
```

So Fisher information *is* (up to `D²`) the kinetic energy of the coordinate-flow field. A single Madelung-type action

```
S[ρ] = ∫ [ ½ρ|v|² − c² 𝔉(ρ) ] √g d⁴x ,   with 𝔉 built from  ρ ln(ρ/ρ∞)  and  I[ρ]
```

then generates the static wake (Part III) as its `∂ₜ = 0` extremum and the hydrodynamic perturbation equations (Part XVII) as its time-dependent fluctuations, from one variational principle. Part XVII stops being a bolt-on. The Fisher coefficient is exactly the slot where an `ℏ` (a quantum potential, Madelung form) would enter if a quantum sector is ever wanted; it need not be turned on for the gravitational sector.

---

## 4. Positioning against Bianconi

Bianconi derives modified Einstein equations from the **quantum relative entropy between two metrics**: the spacetime metric `g` and a metric `G = g + αM − βR` induced by matter fields, treating each metric as a "renormalizable effective density matrix". Her Lagrangian reduces to a cross-entropy `Tr g ln G⁻¹` because `g` has unit eigenvalues (zero self-entropy).

The comparison turns into an asset, not a stretch:

- **She has no fundamental density and must manufacture one.** She reinterprets the *metric* as a density matrix purely to have an entropy to vary. PSK has an actual scalar `ρ`, so it gets a *bona fide* KL relative entropy directly. PSK realizes the same principle (action = relative entropy between a trivial reference and a matter-induced object) at a lower and more literal level.

- **The entropy lives at different levels, and PSK's choice is forced.** PSK's metric map is *unimodular*: `g_tt g_rr = (−ρ∞/ρ)(ρ/ρ∞) = −1` for any `ρ`, and the angular block is unchanged, so `√|g| = r²sinθ` as in flat space. In Bianconi's functional a unimodular metric has **exactly zero** relative entropy (`−ln det(Gg⁻¹) = 0`). PSK's volume-preservation postulate is precisely the statement "the metric carries zero entropy," which *forces* all dynamics into the scalar density sector. The two frameworks are complementary: she puts the entropy in the metric operator; PSK puts it in the density the metric is built from.

- **Opposite dark-sector strategies.** She *generates* a small positive cosmological constant `Λ_G` from her auxiliary G-field (a candidate dark-energy / dark-matter handle). PSK *dissolves* the need for one. Worth stating plainly as a fork, not papering over.

Her one figure (Fig. 1: two curved height-fields over a flat mesh, joined by bidirectional arrows) is instructive precisely because the arrows are bidirectional (Wheeler reciprocity: matter ⇄ geometry), whereas PSK is deliberately one-directional ("Matter as Revealer, Not Actor"). The most compact statement of the ontological difference: **her diagram has two arrows; PSK has one.**

---

## 5. Honest ledger: what this fixes and what it does not

### 5.1 Fixed: sign and normalization discipline

The ansatz approach left signs loose. Two concrete items the entropic form resolves:

1. **`psk_3_1_development.md` §1.6 has a sign slip.** It writes `a = −c²∇ρ/ρ` and equates it to an attractive Newtonian law. With `ρ` higher near the mass (`ρ = ρ∞(1+r_s/2r)`, `∇ρ` pointing inward) attraction requires `a = +c²∇ρ/ρ = −∇Φ` with `Φ = −c² ln(ρ/ρ∞)`. The definite-sign KL functional and its H-theorem remove the ambiguity by construction: the flow always relaxes `F` downhill, fixing every sign once `ρ`-higher-near-mass is chosen.

2. **The density-to-metric normalization needs pinning.** The linear map `g_tt = −ρ∞/ρ` with `ρ = ρ∞(1+r_s/2r)` gives `g_tt ≈ −(1 − r_s/2r)`, a factor of 2 short of Schwarzschild's `−(1 − r_s/r)`. This is the standard isotropic-vs-standard-coordinate discrepancy. It is bookkeeping, not a defect, but the formalization must state which radial coordinate the density map uses and carry the factor consistently into 3.3's Christoffel comparison.

### 5.2 Not fixed

- **G_k / the strong-coupling scale** (`psk_3_1_development.md` §3.4) is orthogonal to this action. The entropic reformulation says nothing about why nuclear-scale coupling is ~10³⁸ G. Still open.
- **Preferred foliation.** A gradient flow selects a time direction (the densification "now"). This is the *opposite* of Bianconi's scrupulous Lorentz invariance. For PSK this is arguably a feature (it already posits a preferred densification time and denies a spacetime manifold), but it must be declared as a deliberate commitment, because it is the first thing a relativist referee will circle. A Lorentz-covariant rewriting, if attempted, would need the flow recast as an entropy-production functional on a foliation, not a naive 3+1 gradient flow.
- **CMB acoustic peaks, cosmology quantitatively.** Untouched here.

---

## 6. Research agenda (catalyst)

Ordered by leverage.

1. **Write the clean derivation of §2 and §3.3.** Pin `ρ`-higher-near-mass, fix all signs, carry the §5.1(2) coordinate normalization, and present `entropy functional → gradient flow → Green's function → Kopit gradient → Newtonian Φ` as a single closed argument. This alone converts the treatise's biggest admitted gap ("wake adopted as ansatz") into "wake derived from an entropic action." Highest value, lowest risk.

2. **Fix the Fisher coefficient from the metric map.** Require the hydrodynamic action of §3.4 to reproduce the constitutive map `g_tt = −ρ∞/ρ`. This should tie the "kinetic" coefficient `D` to `c` non-circularly and test whether the metric map and the flow closure are mutually consistent or merely compatible.

3. **State the Bianconi positioning as a short comparison section** for the treatise or a standalone note (Part XIV "Relationship to Established Frameworks" is the natural home). The unimodularity result (§4) is a genuine, checkable structural statement and good positioning against a recent, credible entropic-gravity paper.

4. **Recover the de Sitter / cosmological limit** `ds² = −c²dt² + e^{2H₀t}[...]` (framework doc §2.3) as the *matter-free* extremum of the same `F` with the `H₀ρ` driving term retained. If the one functional yields both the wake (matter present) and the de Sitter background (matter absent), that is strong internal evidence the action is the right one.

5. **Only then** revisit G_k and the quantum sector (turn on the Fisher/`ℏ` term of §3.4 and ask whether a saturation scale emerges). Deliberately last: it is the least constrained and most speculative.

---

## 7. Provenance

The entropic identification (`Φ = −c² ln(ρ/ρ∞)` as relative-entropy density), the JKO/Fisher reframing, the unimodularity-vs-Bianconi observation, and the sign/normalization corrections in §5.1 are this note's contributions on top of the existing PSK 3.x docs. They are interpretation and proposed formalism, offered as a catalyst, not a claim of completed results. The underlying framework, postulate, metric map, continuity equation, and GR-equivalence are Kopit's, per the cited development documents and the v43 treatise.
