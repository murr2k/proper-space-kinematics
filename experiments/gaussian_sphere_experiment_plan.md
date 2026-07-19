# Experiment: Homogeneous Coordinate Densification and the Two-Observer Sphere

**Status: PLAN ONLY — not started.** For a future Claude Code session using the
MATLAB MCP.

**Framing (read first):** First-principles numerical experiment. **Not**
constrained by PSK's existing `docs/` and not aimed at reproducing them. It may
**converge with or diverge from** PSK; both are acceptable and reportable. Do not
bend the model to PSK's formulas or sign conventions — note resemblances only as
after-the-fact observations. A clean null is a legitimate finding.

**Out of scope this round:** mass/gravity coupling (ρ is externally given, not
mass-sourced); light/photon behavior and redshift (deferred to a follow-on —
see §5, it's where the observables live).

---

## 1. Simplifying constraints (given)

1. **Monotonic**: coordinate density has *always* increased, never decreased —
   `dρ/dt > 0` for all `t`.
2. **Maximally symmetric in space**: `ρ` is homogeneous and isotropic to infinite
   extent → `ρ = ρ(t)` only. (No `∇ρ`; no spatial-curvature branch this round.)
3. **Boundary conditions**: `ρ → 0` as `t → -∞`, `ρ → ∞` as `t → +∞`.
4. **Scale-free**: the absolute value of `ρ` is unitless and physically
   irrelevant; only **ratios** `ρ(t₁)/ρ(t₂)` matter. Equivalently the physics is
   invariant under `ρ → λρ`, so `ρ(now) ≡ 1` is a free gauge choice.

---

## 2. Headline consequence — the growth law is *forced*, not assumed

Constraint 4 means the only physically meaningful quantity built from `ρ` is the
scale-invariant **fractional rate** `H(t) ≡ d(ln ρ)/dt` (invariant under
`ρ → λρ`). Interpreting constraints 3–4 in their strong form — *no epoch is
distinguishable from another by a local measurement* ("the present is always
irrelevant") — the locally-measurable `H(t)` must be identical at every epoch:

```
H(t) = H = const   ⟹   ρ(t) = ρ₀ e^{H t}   (equivalently dρ/dt = Hρ)
```

with `H > 0` automatically giving monotonicity and the `0 → ∞` limits.

- **This is derived here from symmetry, not postulated.** It coincides with PSK's
  founding postulate — record that as an *observation of convergence*, not a goal.
- The model has **exactly one dimensionful parameter**, `H` (units 1/time — the
  sole clock); everything else is dimensionless, honoring constraint 4.
- **Interpretation dependency (flag for the author):** the forcing relies on the
  strong reading of constraint 4 (no epoch locally distinguishable → constant
  `H`). Under a weak reading (any monotonic `ρ(t)` with the right limits, rate
  allowed to vary) exponential is *not* forced and epochs become locally
  distinguishable by their fractional rate. Phase 1 tests exactly this fork.

### 2.1 Foundational character: a scale-free, quantum-free continuum

- **No absolute length — hence no Planck length/time/mass.** The reason is the
  scale symmetry (constraint 4, `ρ→λρ`), which forbids any fixed length — *not*
  the smoothness of the process (a smooth flow can act on a discrete substrate;
  smoothness gives a continuum description, not a proof of no granularity).
  Reinforcing this: the model contains **neither `ℏ` nor an independent `G`**, the
  two ingredients `ℓ_P = √(ℏG/c³)` requires. "No quanta" is therefore a property
  of this deliberately kinematic skeleton, not a theorem about nature.
- **Exactly one length exists:** `c/H` (densification speed × the sole rate) — a
  cosmological (Hubble-radius) scale, the largest, not the smallest.
- **The rate `H` has no internal empirical basis:** measuring a rate needs a
  clock, every clock here co-scales, so `H` is gauge until a non-co-scaling
  process (deferred light/matter) supplies a tick — at which point `H` becomes the
  empirical Hubble constant.
- **OPEN PROBLEM (rank in the SPECULATIVE column, beside the CMB gap):** nature
  manifestly *has* quanta (`ℏ`, discrete spectra, photon counting). A fundamental
  layer with none owes an account of how quantum phenomena emerge from
  densification + couplings. Unsolved; the same challenge faced by
  scale-invariant / classical-continuum programs (Weyl, conformal gravity,
  Penrose CCC).

---

## 3. The two-observer construction under these constraints

- A **Gaussian sphere of fixed, non-zero coordinate width** `s`:
  `g(ξ) = exp(-|ξ-ξ₀|²/2s²)`. Fixed in coordinate labels.
- **Internal observer / ruler**: a second object of fixed coordinate span `ℓ`,
  co-labeled with the sphere. Measures ξ-extents.
- **External ("God's-eye") observer**: uses an absolute measure. The physical
  metric is the flat, homogeneously-scaled `h_ij = a(t)² δ_ij`, with scale factor

  ```
  a(t) = [ρ(t)/ρ(now)]^{-1/3} = e^{-H(t - t_now)/3}      (ratio form — no absolute ρ)
  ```

  (Isotropic, volumetric-density convention; see §6.1.)

**Predicted, to confirm numerically:**
- **External**: physical diameter `∝ a(t)`, shrinking monotonically;
  `a(-∞) = ∞ → a(+∞) = 0`. Homogeneous — every point shrinks toward every other.
- **Internal**: sphere-in-ruler-units `= s/ℓ = const`; and more strongly, **zero
  spatial curvature ⇒ no local internal measurement changes at all.** Homogeneous
  densification is a pure gauge / co-moving rescaling.

---

## 4. What this round actually establishes (and what it cannot)

Because everything is homogeneous **and** co-scaling, with no light:

- **It CAN establish:** (a) the growth law is forced to exponential by the
  symmetry constraints; (b) `ρ(now)` and the value of `ρ` are pure gauge — only
  ratios appear in any expression; (c) homogeneous densification is internally
  **unobservable** (a rigorous null), the external shrink being meaningful only
  against an outside reference the internal observer does not possess.
- **It CANNOT (by construction) produce a physical observable.** Every candidate
  observable — a redshift, a changing rate, a preferred epoch — requires
  *something that does not co-scale*. The dimensionless ratio
  `1 + z ≡ ρ(t_obs)/ρ(t_emit) = e^{HΔt}` (⇒ `Δt = H⁻¹ ln(1+z)`) is the natural
  carrier, but it only becomes measurable once a non-co-scaling probe (light, or
  physically-scaled matter) exists. **That is the next experiment.** Do not
  over-claim observability here.

State this boundary explicitly in the write-up — it is the main intellectual
result, not a limitation to paper over.

---

## 5. Phases (MATLAB MCP)

Each ends with a finding tagged **CONFIRMED / SPECULATIVE / NULL / NOT-SUPPORTED**
in the register of `docs/psk_session_summary.md`.

**Phase 1 — Is the exponential law forced?**
Test the §2 claim numerically. Take candidate `ρ(t)` (exponential, plus
non-exponential monotonic controls: `e^{t³}`, power-law-in-disguise, logistic).
For each, compute the local fractional rate `H(t)` and show whether an internal
observer could use it to date their epoch. Demonstrate that **only** the
constant-`H` (exponential) case makes every epoch locally indistinguishable.
This adjudicates the strong-vs-weak reading of constraint 4.

**Phase 2 — Two-observer visualization + gauge/scale-invariance.**
Animate God's-eye homogeneous shrink `a(t) = e^{-H(t-t_now)/3}` vs the static
internal view (sphere + ruler fixed). Then **verify gauge invariance
numerically**: rescale `ρ → λρ` (i.e. move `t_now`) and show every internal
observable, and every ratio-form external quantity, is unchanged. Build the
dimensionless `1+z = ρ_obs/ρ_emit` and confirm it depends only on `Δt`, not on
absolute `ρ`.

**Phase 3 — Search for ANY internal observable (expected: null).**
Probe whether *anything* local survives homogeneous co-scaling: peculiar-momentum
scaling of a free test particle, proper-time ratios of a co-scaling clock, tidal
response. Expectation is null; the goal is to show *each* candidate observable
reduces either to a cross-epoch ratio or to a comparison against a non-co-scaling
reference — cleanly bounding where real observables can enter and handing a
precise spec to the deferred light experiment. If genuinely null, that is the
result — write it up and stop.

---

## 6. Decisions to lock before coding

1. **ρ exponent**: volumetric density (`a ∝ ρ^{-1/3}`) vs linear (`a ∝ ρ^{-1}`).
   Default: volumetric. Changes every number; state it.
2. **Strong vs weak reading of constraint 4** (§2) — Phase 1 informs this, but the
   author should confirm intent.
3. **Co-scaling boundary**: this round, ruler/clock/observer are *by definition*
   fixed-coordinate (co-scaling). The first object allowed to be set by
   non-co-scaling physics breaks the null — that is the deferred experiment. Keep
   the boundary explicit.

## 7. Deliverable & conventions

- MATLAB `.mlx` / scripts: the epoch-indistinguishability test (Ph1), the
  two-observer animation + gauge-invariance check (Ph2), the internal-observable
  search (Ph3).
- Write-up in the project's CONFIRMED/SPECULATIVE/NULL style.
- Stay in `experiments/`; do **not** edit existing PSK `docs/` or import PSK
  constants as inputs. Promotion to `docs/` is a later, explicit human decision.

## 8. Prior art (positioning, not foundation)

Connect *after* the model stands alone (useful vs the reviewers' literature
critique, but never a source of assumptions):
- **Weyl** conformal/gauge invariance and **Dicke (1957)** "Gravitation without a
  Principle of Relativity": a homogeneous (even position-dependent) rescaling of
  all units is physically vacuous; observables live in what breaks it. Independent
  corroboration of §4's null. Cite, don't derive from.
