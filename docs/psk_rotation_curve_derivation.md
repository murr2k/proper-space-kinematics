# PSK: Rotation Curves from the Densification Equilibrium

## An adversarial verdict on the parameter-free flat-curve claim

**Status:** synthesis and verdict. Consolidates three independent derivation attempts and their nine adversarial reviews, cross-checked against `psk_3_1_development.md`, `psk_entropic_action.md`, and `treatise/PSK_Treatise_v43_4.md`. Every claim is tagged **[derived]**, **[assumed]**, or **[conjecture]**. Nothing here is peer reviewed. All numerics independently recomputed.

---

## 0. The question, stated precisely

Can PSK produce, **parameter-free**, from the single postulate `dρ/dt = H₀ρ` (space densifies uniformly and isotropically at rate `c`, time *is* this densification):

1. **Flat rotation curves** — `v_c(r) → v_f = const` at large `r`;
2. the **baryonic Tully-Fisher relation** `v_f⁴ = G M a₀`;
3. an **acceleration scale** `a₀ ~ cH₀` that emerges rather than being inserted —

with no dark-matter particle and no hand-tuned `a₀`?

The bar the framework must clear is explicit in the brief and in standard physics: bound systems normally **decouple** from Hubble flow (McVittie, Einstein-Straus). The naive de Sitter tidal term at galactic radii is `H₀²r ≈ 1.5×10⁻¹⁵ m/s²` at 10 kpc — five orders below `a₀`, and pointing *outward*. Any PSK claim of a `cH₀`-scale effect at galactic scale must **overcome** this, not merely assert it.

**Verdict, up front: it does not.** cH₀ is inserted, not derived; no parameter-free flat-curve result survives the strongest objections. The reasoning follows.

---

## Part I: The best derivation attempt (presented at full strength)

Of the three routes tried, the **acceleration-scale** route produces the cleanest-looking positive chain, so I present it charitably before dismantling it.

### 1.1 The established (non-controversial) starting point **[derived]**

From the continuity equation with matter as a sink and the flow closure `v = −D∇ln ρ`, the near-field steady state gives (this much is genuine):

$$D\nabla^2\rho = \sigma\,\delta^3(\mathbf r)\;\Rightarrow\;\rho = \rho_\infty + A/r\;\Rightarrow\;\mathbf a = c^2\frac{\nabla\rho}{\rho} = \frac{GM}{r^2}\hat r.$$

A point sink in 3D has a `1/r` Green's function, so an **inverse-square force is a real structural consequence of continuity in flat 3D space.** This is the one non-circular fragment in the whole program. Note, however, the normalization `A = GMρ∞/c²` is **[assumed]** — it is fixed by *demanding* `Φ → −GM/r` (`psk_entropic_action.md` §3.3: "the coefficient is fixed by requiring the potential to be Newtonian"). Only the *shape* is derived; `G` and the amplitude are matched in.

### 1.2 The acceleration scale a₀ = cH₀ **[assumed, dressed as derived]**

Adopt treatise Part VI (line 1242): "the divergence rate is `c` — everywhere, always, at every scale... **not distance-dependent**." Read literally as a constant acceleration floor: divergence velocity accrues to `c` over one Hubble time `t_H = 1/H₀`, so

$$a_0 = c/t_H = cH_0 = 6.6\times10^{-10}\ \mathrm{m/s^2}\quad(\text{coefficient exactly }1).$$

### 1.3 Transition radius — a genuine partial success **[derived from the assumption of 1.2]**

Set convergence equal to the floor:

$$\frac{GM}{r_t^2} = cH_0 \;\Rightarrow\; r_t = \sqrt{GM/cH_0}\;\propto\;M^{1/2}.$$

Numerically `√(GM/cH₀) = 3.6 kpc` for `M = 6×10¹⁰ M_⊙` — a genuinely *galactic* length, and `M^{1/2}` is the **correct MOND transition scaling** (contrast doc 3.1's distance-dependent divergence, which gives the wrong `M^{1/3}`).

### 1.4 Flat curve + BTFR **[assumed — imported wholesale from MOND]**

Assume the deep-field observable acceleration is the geometric mean:

$$a_{\rm obs} = \sqrt{a_N\,a_0} = \frac{\sqrt{GM a_0}}{r}\;\Rightarrow\; v^2 = \sqrt{GM a_0}\ (\text{flat})\;\Rightarrow\; v^4 = GM a_0.$$

The algebra is exact and yields both targets. **This is the entire game, and the geometric mean is inserted, not derived** (see §3).

---

## Part II: Numerical comparison to a₀

All figures recomputed (`c = 2.998×10⁸`, `H₀ = 2.2×10⁻¹⁸ s⁻¹` = 67 km/s/Mpc, `a₀,obs = 1.2×10⁻¹⁰`):

| Quantity | Value | vs. observed a₀ |
|---|---|---|
| `cH₀` | `6.6×10⁻¹⁰ m/s²` | **5.5× too large** |
| `cH₀/2π` | `1.05×10⁻¹⁰ m/s²` | **13% too small** (2π underived) |
| `H₀²r` @ 10 kpc (de Sitter tidal) | `1.5×10⁻¹⁵ m/s²` | `1.2×10⁻⁵ a₀` (~5 orders below) |
| `√(GM/cH₀)` (transition radius) | `3.6 kpc` | galactic ✓ |
| `v_flat = (GM·cH₀)^{1/4}` | `269 km/s` | 53% high (vs ~176 km/s obs) |
| `H₀·d_Moon` | `2.67 cm/yr` | ~70% of the fully-tidal 3.8 cm/yr |

Two corrections to the brief and to one review, for the record:
- The brief's claim that the tidal term is "~40 orders below a₀" is **wrong**. Correct value: `H₀²r = 1.5×10⁻¹⁵ m/s² ≈ 1.2×10⁻⁵ a₀`, i.e. **~5 orders** below. (One review's "~1×10⁻⁴⁹, 40 orders" is arithmetic error.) The qualitative conclusion — negligible and wrong-signed — is unchanged.
- The often-quoted `a₀ ≈ cH₀/2π` lands `13%` *low*, not "within 10%," and the `2π` appears nowhere in any PSK equation.

---

## Part III: Adversarial findings — why the chain fails

### 3.1 cH₀ is a dimensional tautology, not a derivation **[fatal]**

`a₀` has units [velocity]×[rate]. PSK's postulate contains **exactly one velocity (`c`) and one rate (`H₀`)**. Therefore `cH₀` is the *only* acceleration the theory can build, and "`a₀ ~ cH₀`" is guaranteed the instant one decides `a₀` comes from `c` and `H₀`. It has **zero physical content** — it is Milgrom's coincidence (1983), predating PSK, not a PSK result. The colleague's own admission that "no PSK equation fixes the coefficient" *is* the proof it is dimensional analysis. The real physics lives entirely in the O(1) prefactor, which is unfixed and off by 5.4× at coefficient 1; the fitting `2π` is underived and still 13% low.

**Sharper still:** PSK's *actual* divergence law is the distance-proportional recession `v = H₀d` (treatise lines 287, 317, 543, 573). Its local tidal acceleration is `dv/dt = H₀v = H₀²d` — the standard de Sitter term, `1.5×10⁻¹⁵ m/s²` at 10 kpc. To manufacture `cH₀` you must evaluate `H₀²d` at `d = c/H₀` (the Hubble radius) and then apply the result locally at galactic `r ≪ c/H₀`. **You get the Hubble-scale answer because you inserted the Hubble-scale length.** That is assuming the conclusion.

### 3.2 The treatise contradicts itself on the one load-bearing premise **[fatal]**

The constant-`cH₀`-floor reading rests entirely on treatise line 1242 ("not distance-dependent"). Verified against source, that sentence is **real but internally contradicted**:

- Lines 287 / 543 / 573 (definitional): "Divergence: space accumulating between points, **proportional to distance**."
- Line 317: "cumulative divergence: **v = Hd**."
- Line 1244, *inside the same "not distance-dependent" section*: "the Hubble radius is where **cumulative** metric expansion reaches velocity `c` — the same process, **integrated over cosmic distance**."

So the treatise asserts both readings. Reconciled physically, "rate `c` everywhere" means the *local rate* is `H₀` (constant), which integrates to `v = H₀d`, whose acceleration is the negligible `H₀²d`. The constant-`cH₀` floor is nowhere derived; it is a narrative assertion in tension with the framework's own definitions. (The claim in one attempt that Part VI supports a constant floor is thus *quotable* but not *load-bearing*; the physics reviewer's rebuttal is correct regardless of which sentence one privileges.)

### 3.3 The flat curve requires 1/r; PSK's structure admits only 1/r² and r **[fatal, structural no-go]**

A flat curve needs `a ∝ 1/r` (equivalently `a = √(a_N a₀)`, the geometric mean; equivalently an isothermal source `ρ ~ 1/r²`, `Φ ~ ln r`). This is **intrinsically nonlinear**. PSK's convergence/divergence balance is strictly **additive**:

$$a(r) = a_{\rm conv} + a_{\rm div} = \frac{GM}{r^2} + (\text{de Sitter } \propto r).$$

An additive combination can never produce a geometric mean. PSK's point sink gives `1/r²` (Keplerian); its distributed `H₀ρ` background sources `∇²Φ = const ⇒ a ∝ r` (rising, solid-body). **Neither is the `1/r` a flat curve demands.** The "missing middle" `1/r` is exactly where `a₀` would have to be inserted — i.e. the isothermal halo (dark matter) one is trying to eliminate.

### 3.4 PSK's most rigorous formalism structurally forbids MOND **[fatal]**

The entropic action (`psk_entropic_action.md`), PSK's best formalization, is the **convex** KL free energy `F = ∫[ρ ln(ρ/ρ∞) − ρ + ρ∞]`. Its Wasserstein gradient flow is the **linear** Fokker-Planck/Poisson equation `∂ρ/∂t = ∇²ρ` — *exactly Newtonian gravity, with no acceleration scale, no μ-function, Keplerian (falling) curves.* Producing `a = √(a_N a₀)` needs a **non-convex or `|∇ρ|`-type** functional PSK has not written. PSK's own strongest machinery actively *contradicts* the flat-curve claim.

### 3.5 Bound-system decoupling is reproduced, not overcome **[fatal]**

The only parameter-free diffusion constant built from `{c, H₀}` with correct units [m²/s] is `D = c²/H₀`. With it, the continuity equation's screening/oscillation length is exactly `√(D/H₀) = c/H₀` — the **Hubble radius**. All divergence physics is confined to cosmological scale; inside a galaxy (`kr ~ 10⁻⁶`) the field is pure Newtonian. **PSK independently re-derives the McVittie/Einstein-Straus decoupling it needed to defeat.** (Minor technical note: the reconstructed operator is oscillatory `+k²`, not an exponentially screened Yukawa `−k²`, and as a reaction-diffusion with `H₀ > 0` it is a *growing* mode; but the near-field stays `1/r` and the correction is even smaller, so the conclusion is unaffected.)

PSK is then caught in a **dilemma**: its own equilibrium principle `V·ρ = const` (treatise line 625) *is* a convergence↔divergence cancellation statement ⇒ no net galactic effect ⇒ Newton; while the uncancelled reading (uniform `cH₀`) is solar-system-lethal (§3.7).

### 3.6 Wrong sign and wrong shape **[fatal]**

The divergence term is explicitly **outward** — treatise line 1285: "metric expansion at rate `c` **pushes the star outward**." An outward term *reduces* effective gravity and unbinds orbits, the opposite of flattening. And even granting a constant inward floor, `a = const ⇒ v ∝ √r` (rising, unbounded) or a U-shaped dip with minimum at `√(GM/a₀)` — never the observed flat plateau over many disk scale-lengths.

### 3.7 Solar-system exclusion **[fatal for the MOND-viable reading]**

The uniform-`cH₀` reading is an additive, linear, constant `6.6×10⁻¹⁰ m/s²` everywhere, with **no strong-field suppression** (PSK has no μ-function, §3.4). At Saturn this is `~10⁻⁵` fractional; Cassini/INPOP/EPM ephemeris bounds on an anomalous constant acceleration are `~10⁻¹³–10⁻¹⁴ m/s²`. PSK's `cH₀` exceeds these by **3–5 orders of magnitude**. MOND survives the solar system *only* via the μ-interpolation that hides `a₀` in the strong field (the Sun's MOND radius `√(GM_⊙/a₀) ≈ 7000 AU` sits outside all planets). PSK lacks it. The PSK version that *is* ephemeris-safe (`H₀²r ~ 10⁻²⁴ m/s²` at Saturn) is the version that does nothing at galaxies — the same failure.

### 3.8 Empirical: length-keyed vs. acceleration-keyed **[fatal]**

The observed radial-acceleration relation (SPARC, 153 galaxies; Lelli-McGaugh-Schombert) is keyed to a **universal acceleration** `a₀`, with scatter (~0.11 dex) dominated by observational error. PSK's *only* transition scale is the **length** `r_g = GM/c² ∝ M` (0.003 pc for the MW), and PSK is exactly Newtonian for all observable `r` (`r_g/r_disk ~ 3×10⁻⁷`), so it predicts **zero galactic mass discrepancy** — flatly contradicting the RAR. The "formation-signature" alternative (treatise line 1708) predicts large history-dependent scatter the tight RAR excludes, and fails for gas-rich dwarfs that have completed many dynamical times yet are still flat. The treatise's lunar-recession claim (line 1277) is directly falsified: `H₀·d_Moon = 2.67 cm/yr` overshoots the fully tidally-accounted 3.8 cm/yr budget by ~2.4×.

### 3.9 The quantitative machinery is malformed as written **[fatal]**

The load-bearing velocity field (`psk_3_1_development.md` line 73)

$$v(r) = \frac{GM}{c\,r^2} - \frac{H_0 r}{3}$$

is **dimensionally inconsistent**: term 1 is a rate (`4.6×10⁻¹⁹ s⁻¹`), term 2 a velocity (`226 m/s`). Root cause: the closure "`D` set by `c`" (line 79) uses `c` [m/s] where a diffusion coefficient [m²/s] is required, dropping one length; the sink `σ = GMρ∞/c` (line 69) is short the same power. Additional source defects found on re-reading: the doc's own integration drops a factor `4π`; its `r→∞, v→0` boundary condition contradicts the `H₀` source (which makes `v → +H₀r/3`); and its two definitions of `σ` (lines 61 vs 69) are mutually consistent only for `M ≈ 10⁸⁰ kg` (order the whole observable universe). The convergence/divergence *velocity* sector has no valid quantitative statement.

### 3.10 PSK concedes it **[verified from source]**

The treatise states, verbatim: "Galaxy rotation curves have **not been derived** from first principles" (line 177); "the flat curve **may** emerge naturally" (line 1289); "This **remains to be developed**" (line 1708); "What PSK has **not** done: ...Computed galaxy rotation curves from first principles" (line 2655); and the assessment table (line 3162) marks the wake "**ANSATZ USED** — Empirically required form adopted; derivation from first principles pending."

---

## Part IV: What survives

| Claim | Standing |
|---|---|
| Inverse-square *shape* from 3D point-sink Green's function | **[derived]** — genuine, non-circular |
| Newtonian amplitude `A = GMρ∞/c²` | **[assumed]** — fit to Newton |
| `a₀ ~ cH₀` (order of magnitude) | **[assumed]** — Milgrom coincidence, forced by the `{c, H₀}` constant count; not a PSK derivation; off 5.4× |
| Transition radius `r_t ∝ M^{1/2}` | **[conjecture]** — correct MOND scaling but *tautological* (true of any constant `a₀`); tests the inserted floor, not the postulate |
| Geometric mean `a = √(a_N a₀)` | **[assumed]** — imported wholesale from MOND; the entire flat-curve/BTFR result rides on it |
| Flat curves, BTFR, parameter-free `a₀` | **not obtained** |

The strongest *surviving* statement is deflationary: **a framework whose postulate contains only `c` and `H₀` can produce accelerations only as O(`cH₀`) and lengths only as O(`c/H₀`), so a galactic-scale flattening term is structurally unreachable without inserting a new scale or a nonlinear closure.** PSK sits at the right order of magnitude and the right `M^{1/2}` transition scaling for galaxies — a suggestive coincidence and a clean conceptual target — but that is not a derivation.

---

## Part V: What would make it rigorous

1. **Derive a nonlinear closure or non-convex functional** from densification alone that yields `a = √(a_N a₀)` deep-field and `a = a_N` strong-field, with a **derived** μ(a/a₀) and a **derived** O(1) coefficient. Absent a derived μ, there is no theory — the convex KL action must be replaced, and the replacement must follow from the postulate, not from MOND.
2. **Fix the dimensional foundation.** Assign `ρ` units, make `D` a genuine [m²/s] coefficient, and derive its value non-circularly. If `D = c²/H₀` is forced, prove the effect is *not* screened at `c/H₀`; if a galactic `D` is needed, derive that scale (do not fit it).
3. **Resolve the treatise's contradiction.** Divergence is either `v = Hd` (negligible) or a constant `cH₀` floor; commit and derive the galactic curve from the *field equation*, not narrative.
4. **Exhibit a matched interior solution** (PSK's analogue of Einstein-Straus/McVittie) showing *how* a Hubble-scale term survives inside a bound overdensity — the thing the brief demanded and the treatise only asserts.
5. **Derive the prefactor** mapping `cH₀ → a₀` (~1/5.5, or the conjectured 1/2π that is itself 13% off). Until a mechanism produces it, `a₀` is fit.
6. **Predict BTFR slope (~4), normalization, and the tight RAR scatter from baryons alone**, tied to baryonic (not total) mass, with an acceleration-keyed (not length-keyed) transition, and show consistency with SPARC.
7. **Pass Cassini/ephemeris and lunar-laser-ranging** simultaneously with the galactic prediction — which *requires* the derived μ to suppress the correction below `~10⁻¹⁴ m/s²` in the strong field.

---

## Part VI: Verdict

**PSK does not derive flat rotation curves parameter-free, and the failure is structural rather than merely incomplete.** Three independent rigorous attempts all fail; all nine adversarial reviews return *fatally-flawed*. `cH₀` does not emerge from the postulate — it is the unique acceleration the theory's two constants can form, so its order of magnitude is guaranteed by construction (Milgrom's coincidence), while the coefficient that carries the actual physics is unfixed and 5.4× off. Every route to a real flat curve inserts either a nonlinear μ-function or a galactic length scale (an isothermal halo = dark matter renamed); PSK's own convex entropic action gives linear Poisson (Newton, no scale) and reproduces exactly the bound-system decoupling it needed to overcome. The derived divergence term is the wrong sign (outward) and wrong shape (rising), the MOND-viable uniform reading is solar-system-excluded by 3–5 orders of magnitude, and the acceleration-keyed RAR contradicts PSK's length-keyed, observably-Newtonian structure. What survives — inverse-square *shape* from continuity, and `{c, H₀}` landing at the right order of magnitude and `M^{1/2}` scaling — is a genuine but non-exclusive coincidence, and the treatise concedes as much in four places.

*Tag summary:* Newtonian shape **[derived]**; `a₀ ~ cH₀`, geometric mean, constant-floor reading **[assumed]**; `M^{1/2}` transition and any flattening mechanism **[conjecture]**. Parameter-free flat curves: **not achieved.**

---

## Provenance

This verdict was produced by a 13-agent adversarial workflow (2026-07-15): three independent derivation attempts (convergence/divergence dynamics, entropic log-potential, acceleration-scale first principles), each stress-tested by a three-lens adversarial panel (circularity/hidden-parameters, dimensional rigor, empirical/standard-physics), then synthesized by a senior-theorist agent instructed to credit nothing the reviewers demolished. All three attempts returned negative; all nine reviews returned fatally-flawed. Numerics independently recomputed by the agents. Companion docs: psk_entropic_action.md, psk_novelty_assessment.md, psk_3_1_development.md.
