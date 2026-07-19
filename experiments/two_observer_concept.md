# The Two-Observer Concept: Coordinate Densification as Gauge

**Status:** first-principles concept note, drafted from a working session (sphere
model in `experiments/matlab/two_observer_sphere.m`). It is developed on its own
terms and **may converge with or diverge from** the existing PSK corpus; points of
contact are noted as observations, not targets. This round establishes the
*uniform/gauge skeleton*; the observable sector is deliberately deferred (§7).

---

## 1. The construction

A body of matter (a Gaussian sphere) sits in a Cartesian R³ whose **coordinate
density `ρ`** increases in time. In this round `ρ` is **homogeneous, isotropic,
and infinite in extent**, so `ρ = ρ(t)` only, and the physical scale factor of any
coordinate-defined feature is `a(ρ) = ρ^(-1/3)` (volumetric-density convention).

## 2. The single invariant

Matter holds a **constant volume *within* coordinate space** — a fixed *proportion*
of the coordinate frame (equivalently, a fixed coordinate volume). It is not pinned
to any absolute size; it is pinned to a *fraction of the space it inhabits*. As
coordinate space densifies, matter rides along, keeping that fraction.

## 3. The two vantage points

- **God's-eye (external, against a fixed absolute frame).** The entire coordinate
  scene — the coordinate cell structure *and* the matter within it — shrinks
  together, uniformly, by `a(ρ) = ρ^(-1/3)`. Matter *appears* to shrink. But that
  appearance exists only relative to an absolute ruler that does **not** participate
  in the densification, and the theory grants no such ruler to anyone inside. **The
  God's-eye frame is a pedagogical fiction.**
- **Internal (co-moving — the only physically real view).** Every ruler, every body,
  and the coordinate lattice all co-scale together. Nothing changes size relative to
  anything else. The densification is **undetectable from inside**: an internal
  observer cannot measure `ρ`, cannot date their epoch, cannot tell that space is
  densifying at all.

## 4. Why "shrinking" is a misnomer

Matter never occupies less space — it does not compress or lose volume. What changes
is the **coordinate density of space itself**; matter keeps its fixed share of that
space. "Shrink" imports a false picture of matter contracting. The correct picture is
**space densifying while matter holds its proportion**, and the apparent contraction
is an artifact of viewing it against a fictional absolute frame.

## 5. The result: uniform densification is pure gauge

Because *everything* co-scales together — space, matter, and the rulers made of
matter — a homogeneous densification changes no internal relationship and is
**unobservable in isolation**. It is a global scale transformation, physically vacuous
from within. This is Weyl's "only ratios are physical" / Dicke's variable-units
statement, reached *from* the construction rather than imposed on it. (See
`docs/psk_conformal_gauge.md` §2, §4.)

## 6. What the constraints pin down

From the accompanying constraints (`ρ` monotonic; homogeneous; scale-free — only
ratios physical; no preferred epoch):

- **The growth law is forced:** `ρ(t) = ρ₀ e^{Ht}`. A constant fractional rate `H` is
  the only law under which no epoch is locally distinguishable (Cauchy functional
  equation on `d ln ρ/dt`).
- **One dimensionful number** (`H`) and hence **one length** (`c/H`, cosmological).
  There is **no absolute length** — no Planck length/time/mass — because the scale
  symmetry forbids a fixed scale (and the model has no `ℏ`, no independent `G` to
  build one from).
- **`H` has no internal empirical basis:** measuring a rate needs a clock, and every
  clock here co-scales. `H` gains meaning only against something that does not
  co-scale.

## 7. Where the physics must live (scope / next)

All observable content is quarantined in whatever **breaks the co-scaling**. This
round has none by construction, so it predicts nothing measurable — that is the point,
not a gap. Two routes out, both deferred to later rounds:

- **Gradients of `ρ` (inhomogeneity).** Relax homogeneity: a spatially varying `ρ`
  gives the induced metric real **curvature**, which *is* observable (this is the
  wake/gradient = physical part of `psk_conformal_gauge.md` §4).
- **A non-co-scaling reference.** Introduce something whose size is set by physics
  that does *not* ride the densification: matter with a fixed **proper** volume (the
  "rod that refuses the gauge," §4), or **light**, whose wavelength carries the
  density *ratio* between epochs as a redshift `1+z = ρ_obs/ρ_emit`, giving
  `Δt = H^(-1) ln(1+z)`.

**In one line:** uniform coordinate densification is a forced-exponential, scale-free,
internally-invisible gauge mode; matter is a fixed *proportion* of the densifying
space, not a fixed absolute size; and every real observable lives in what refuses to
co-scale — gradients (curvature) or non-co-scaling references (proper-volume matter,
light).
