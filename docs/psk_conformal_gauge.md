# PSK and the Conformal/Gauge Question
## Dicke's variable units, Weyl's gauge invariance, and what "densification" can and cannot mean

**Author of framework:** M. L. Kopit
**This note:** drafted 2026-07-18 as an AI-assisted synthesis, prompted by the
question of how the conformal-factor move of Dicke (1957) and Weyl's original
gauge-invariance point ("a uniform rescaling of everything, rulers included, is
undetectable from inside; it is meaningful only relative to an outside, unscaled
reference") bear on PSK. External literature was gathered and adversarially
verified in a dedicated research pass; PSK-internal claims are cited to the
existing docs.
**Status:** interpretation and positioning. Claims are tagged **[established in
PSK docs]**, **[reframing]**, or **[conjecture]**. External facts carry
citations (see References). Nothing here is peer reviewed.

---

## 0. Why this note exists

PSK's own related-work survey (`review_response/psk_related_work.md` §1, §10)
already places PSK in the "conformal cosmology" neighborhood and cites Mannheim's
conformal gravity and a cluster of modern flat-space conformal models (Dvorský,
Austin, Vavryčuk). But it cites **neither Dicke (1957) nor Weyl (1918)** — the two
foundational sources of the very move PSK makes: reproduce gravity on *flat* space
by letting a scalar field rescale the units of measurement.

The absence is not an oversight. PSK reached the variable-units insight
independently, and a multi-year prior-art search did not surface Dicke or Weyl;
this note supplies that prior art (found by a systematic AI-assisted search that
years of manual searching had missed). The relationship is therefore **independent
convergence, not descent**, and that cuts both ways. It confers no priority novelty
— Dicke and Weyl got there first — but independent rediscovery of the same
structural move is itself weak evidence that the structure is *natural* rather than
contrived: two investigators, starting from unrelated motivations, landing on
"rescale the units on flat space" suggests the move is forced by the problem, not
an artifact of one person's taste. Naming the connection then does two things: it
gives PSK a century of prior art to stand on, and it imports a century of sharp
objections PSK must answer.

The treatise already gropes toward the central idea without naming it. Three
passages in `treatise/PSK_Treatise_v43_4.md` are, in effect, unlabelled statements
of the Weyl/Dicke observability principle:

- *"You cannot measure densification occurring at anything other than the rate it
  occurs"* (line 329) — the uniform densification is undetectable from inside.
- *"The numerical value of c ... may be tautological — meters and seconds are
  themselves defined by atomic processes that PSK claims are determined by c"*
  (line 441) — units are fixed by matter; only ratios are physical.
- Volume preservation, and the distinction between matter's constant *proper*
  volume and its density-dependent *coordinate* footprint (lines 411-413, 888) —
  matter is the rod that does not co-scale.

This note names those instincts, connects them to the Weyl → Dicke →
conformal/unimodular-gravity tradition, and uses that tradition to sharpen (and in
one place, defend) PSK's claims about what densification is and whether it is
observable.

---

## 1. Dicke 1957: variable units on flat space **[external]**

Dicke's paper is **"Gravitation without a Principle of Equivalence"** (Rev. Mod.
Phys. **29**, 363, 1957) — not "...Relativity"; the slip is worth correcting
because the real title is on-message. Dicke set out to *derive* the equivalence of
gravitational and inertial mass rather than assume it, which is exactly PSK's
stance in `psk_novelty_assessment.md` §2 (equivalence "as an identity, not a
measured coincidence").

The mechanism: model gravity on **flat** space as a spatially varying refractive
index / dielectric constant `K` of the vacuum (the "polarizable vacuum"), so the
true speed of light is reduced to `c/K` in a gravitational potential. Units are
**not** held fixed — they run with the field: rulers shrink `L = L₀/√K`, clocks
slow `dt = dt₀√K`, masses grow `m = m₀ K^{3/2}`, atomic frequencies redshift
`ω = ω₀/√K` — while the **locally measured** speed of light renormalizes back to
the constant `c`. [verified: Dicke 1957, as formalized by Puthoff's
polarizable-vacuum papers; the PV formalization is a fringe-adjacent source and is
cited only for the explicit scaling formulas, not as an endorsed complete theory.]

Because the resulting weak-field metric coincides with Schwarzschild
(`PPN β = γ = 1`), the model **reproduces the classical GR tests** — gravitational
redshift, 1.75″ light deflection, 43″/century perihelion advance, radar/Shapiro
delay — and is experimentally indistinguishable from GR to the order those tests
probe, diverging only at higher order / strong field. [verified: Dicke 1957;
Unzicker gr-qc/0511038] It seeded **Brans–Dicke** scalar-tensor gravity (1961),
in which `G = 1/φ` varies and GR is recovered as `ω → ∞`. [verified: Peebles,
arXiv:1603.06474]

**The lesson PSK cannot avoid.** Dicke already established, sixty-eight years ago,
that a flat-space variable-units theory *should* reproduce GR's classical tests.
So PSK's own GR-equivalence (`psk_3_complete_framework.md` Part VII, "all
Christoffel symbols identical to Schwarzschild") is **expected lineage, not
evidence of novelty.** This is consistent with the honest verdict already recorded
in `psk_novelty_assessment.md` §0, §3: where PSK is equivalent, it cannot bring
new knowledge. Dicke is the historical proof of that principle for exactly PSK's
class of theory.

---

## 2. Weyl 1918: a uniform rescaling is unobservable from inside **[external]**

Weyl ("Gravitation und Elektrizität," 1918) imposed a *second* invariance beyond
coordinate invariance — local **gauge** invariance ("Eichinvarianz"): physics must
be unchanged under `g_ik → λ(x) g_ik` for an arbitrary positive function of
position. The consequence he stated plainly: *"Only the ratios of the g_ik have an
immediate ... physical meaning."* Absolute scale is not physical; lengths can be
compared directly only at the same point. [verified: Weyl 1918; the name
"gauge/Eichinvarianz" for this scale invariance is standard — Jackson & Okun,
arXiv:hep-ph/0012061] This is the origin of the framing above: a
uniform rescaling of everything is undetectable from inside; scale is meaningful
only relative to an outside reference.

Weyl's motivation was unification — he identified the length-connection 1-form
`φ_i` with the electromagnetic four-potential (`φ_i → φ_i + d ln λ` mirroring
`A → A + df`). [verified] **Einstein's objection** was the *second clock effect*:
if the field strength `H = dφ` does not vanish, two clocks synchronized, separated,
and reunited would tick at different rates depending on their history — precluding
the sharp, path-independent atomic spectral lines we observe. Modern work argues
the objection is evadable: in **Weyl-integrable** spacetime (`H = 0`) there is no
second clock effect, and Hobson & Lasenby (2020) argue full Weyl gauge theories do
not predict one once the Weyl-covariant derivative and scaling weights are handled
correctly. The point remains actively debated. [verified: Hobson & Lasenby, Phys.
Rev. D 102, 084040, arXiv:2009.06407; and the 2022–2023 exchange]

Two further results from the verification pass bound how far the "it's only gauge"
reading can be pushed:

- **A global/uniform scale is pure gauge (unobservable in isolation)**, because no
  experiment measures an absolute scale — every dimensionful quantity is compared
  to a fixed unit, so only dimensionless ratios are physical. A *fixed atomic/matter
  length scale*, set by dimensionful constants, is precisely what breaks scale
  invariance and can make a residual scale factor observable. [verified: Postma &
  Volponi, Phys. Rev. D 90, 103516, arXiv:1407.6874; Duff, arXiv:hep-th/0208093]
- **But a conformal transformation is not automatically unphysical.** The
  Einstein-frame vs Jordan-frame equivalence holds *classically only when units are
  made to run* with the factor (Dicke's 1962 mechanism), and appears to fail at the
  quantum level and to depend on which observables are compared. The literature is
  genuinely split; the research pass explicitly **refuted** both the flat claim
  "the frames are unconditionally equivalent because absolute scale is unmeasurable"
  and the claim "they are falsifiably distinguished by H(z)/distance modulus." Treat
  frame equivalence as unsettled. [verified: Faraoni & Nadeau, Phys. Rev. D 75,
  023501, arXiv:gr-qc/0612075; Capozziello et al., arXiv:1003.5394; both refutations
  recorded]

Mannheim's conformal gravity takes the *opposite* stance to a fixed matter scale:
it treats local conformal symmetry as an exact gauge symmetry that forbids *any*
dimensionful constant (no Newton constant, no `Λ`), leaving a dimensionless
coupling and a fourth-order Weyl-squared action. [verified: Mannheim, Found. Phys.
42, 388, arXiv:1101.2186] PSK sits at the far end from Mannheim: it keeps `c` and
`H₀` as dimensionful primitives and lets *matter* set the scale — see §4.

---

## 3. Mapping onto PSK **[reframing]**

The correspondence is close and specific.

| Weyl / Dicke concept | PSK realization | Source |
|---|---|---|
| Scalar field that rescales measured units | coordinate density `ρ(x,t)` | framework Part II |
| Dicke's refractive index `K` of the vacuum | `ρ/ρ∞` (space is "denser," light/geodesics bend) | framework §2, §3 |
| Metric built from the scale field | `g_tt = −ρ∞/ρ`, `g_rr = ρ/ρ∞` | framework §2.1 |
| Weyl's uniform rescaling `g → λ g` | the postulate `dρ/dt = H₀ρ` (uniform densification) | framework §1.1 |
| "Only ratios are physical" | `Φ = −c² ln(ρ/ρ∞)`; redshift `ρ_o/ρ_s = 1+z` | entropic §2; framework §6.1 |
| Locally measured `c` stays constant | "you cannot measure densification at any rate but its own" | treatise:329 |

Two things follow immediately.

**(a) PSK's observables are exactly the gauge-invariant quantities the tradition
allows.** The potential is a *ratio* — a relative entropy / surprisal
`Φ = −c² ln(ρ/ρ∞)` (`psk_entropic_action.md` §2) — and the cosmological
observable is a *ratio* of densities `ρ_o/ρ_s`. PSK never asks you to measure `ρ`
in absolute terms; it only ever uses `ρ/ρ∞`. That is precisely Weyl's "only ratios
are physical" and Duff's "only dimensionless quantities are real," honored by
construction rather than imposed.

**(b) PSK already concedes the uniform part is unobservable.** The treatise's
"you cannot measure densification occurring at anything other than the rate it
occurs" (line 329) is, translated, *the uniform densification is pure gauge from
inside.* PSK does not treat this as a weakness; it treats the invariance of `c` as
its explanation. The Weyl/Dicke framing makes that move legitimate and names it.

---

## 4. The crux: matter's proper volume is the unscaled reference **[reframing]**

Here is the sharpest challenge to *any* flat-space reformulation, stated by a
sympathetic VSL author: on flat spacetime, treating `c` (or a scale factor) as
variable is a *trivial, gauge-like relabeling that is not locally detectable*; it
acquires physical content **only when the variation shows up as curvature.**
[verified: Unzicker, gr-qc/0511038, §3.1, §3.3] If PSK's densification were nothing
but a uniform rescaling, the objection would be fatal: densification would be a
coordinate choice, not physics.

PSK's answer is structural, and it is the same answer Einstein gave Weyl — turned
from objection into postulate.

- **The uniform mode is gauge.** `dρ/dt = H₀ρ` applied everywhere is a global
  rescaling; consistent with the tradition, it is unobservable in isolation, and
  PSK agrees (treatise:329). It becomes observable only *relative to something that
  does not co-scale*, and then only as a ratio (redshift).
- **Matter is that something.** PSK's volume-preservation postulate —
  `V(t)ρ(t) = V₀ρ₀`, matter maintains constant *proper* volume while its
  *coordinate* footprint shrinks into the densifying background (treatise:888) —
  is precisely an **outside, unscaled reference standard.** Matter is the rod that
  refuses the gauge. This is Einstein's "atoms set an absolute length" objection to
  Weyl, promoted from refutation to axiom: PSK *needs* matter not to co-scale, and
  says so.
- **The gradient mode is physical because it is curvature.** The wake
  `∇ρ = −GMρ∞/c² r² r̂` reproduces the Schwarzschild Christoffel symbols exactly
  (`psk_3_3`, framework Part V). So the *gradient* of the scale field is not a
  relabeling; it carries the identical connection/geodesic content GR encodes as
  curvature — which is exactly the condition Unzicker names for physical content.
  The convergence (wake) is the curvature-producing, physical part; the uniform
  densification is the reference-relative, gauge part.

So PSK cleanly splits its one field into a gauge piece (uniform densification,
unobservable except against matter) and a physical piece (the gradient, which *is*
the curvature). The split is not ad hoc: it is the same field `ρ`, and the divider
is whether matter, the fixed reference, is present to break the scale symmetry.

**A bonus: PSK avoids the second clock effect by construction.** Weyl's clocks
misbehave because his length connection is *non-integrable* (path-dependent). PSK's
`ρ(x,t)` is a single-valued scalar field, so the accumulated scale factor between
two events depends only on their endpoint densities, never on the path. PSK is
therefore in the integrable (Weyl-integrable-like) class, where no second clock
effect arises — it sidesteps Einstein's objection not by the delicate
Hobson–Lasenby route but by never having a non-integrable connection in the first
place. **[reframing; the integrability is immediate from `ρ` being a field, but the
identification with the WIST no-second-clock-effect result is not independently
verified here.]**

---

## 5. Unimodular, not conformal — why PSK is not "just a conformal gauge" **[established in PSK docs + reframing]**

It would be easy to file PSK under "conformal cosmology" and stop. That is
imprecise, and the imprecision is favorable to PSK. A pure Weyl/conformal
transformation multiplies *every* metric component by the same factor,
`g → Ω² g`. PSK's map does the opposite in the `t`–`r` block: it scales `g_tt` by
`ρ∞/ρ` and `g_rr` by `ρ/ρ∞` — *reciprocal* factors — so

```
g_tt · g_rr = (−ρ∞/ρ)(ρ/ρ∞) = −1   for any ρ,   and   √|g| = r² sinθ  (flat).
```

PSK's constitutive map is **unimodular** (volume-preserving), not conformal. This
is already established in the entropic-action note (`psk_entropic_action.md` §4):
the map carries **zero** metric-level relative entropy, which is what *forces* all
dynamics into the scalar density sector rather than the metric. Consequences:

- PSK is not a member of the conformal class, so the blanket charge "a conformal
  factor is pure gauge, hence your densification is unobservable" does **not** apply
  in the pure-Weyl form. PSK does an anisotropic, volume-preserving distortion
  driven by `ρ`, and pins the physical content in `ρ`'s gradient (§4).
- Even the standard Dicke/isotropic-coordinate presentation is spatially
  *conformal* (equal spatial factors), so PSK's unimodular map is a genuine
  structural choice distinct from both Weyl and textbook Dicke. **[reframing]**
- The natural formal neighbor is therefore **unimodular gravity** (fixed `det g`,
  the conformal/volume mode frozen), not conformal gravity. A targeted, verified
  research pass (2026-07-19) confirmed this is a live, literature-anchored
  connection; it is developed below as a forward research direction.

### 5.1 A new avenue of investigation (post-v43): PSK as a unimodular theory

> **Preserving the record.** The v43 treatise (`treatise/PSK_Treatise_v43_4.md`)
> is the historical framework of PSK and is left unchanged. What follows is a *new
> avenue opened after v43*, from this positioning work and a verified literature
> pass (25 confirmed sub-claims, 0 refuted). It is a direction for future
> development, not a retroactive part of PSK's history. Tags: **[external]**
> verified literature, **[reframing]** PSK reading, **[open]** load-bearing
> unresolved question.

**The formal home is real. [external]** Fixing the metric determinant — PSK's
`g_tt·g_rr = −1`, `√|g| = r²sinθ` — is precisely the defining condition of
unimodular gravity. Verified consequences:

- It reduces Einstein's equations to their **trace-free** part, and the
  cosmological constant `Λ` becomes an **integration constant** of the equations of
  motion, not a Lagrangian coupling (Unruh 1989; Ellis et al. 2011). The trace-free
  equations are blind to `T_μν → T_μν + ρ_vac g_μν`, so a **constant vacuum energy
  does not gravitate** — dissolving the QFT-vacuum-vs-observed-`Λ` *discrepancy*,
  though not fixing the observed *value* of `Λ`.
- The symmetry group drops from full diffeomorphisms to **volume-preserving
  (transverse) diffeomorphisms**, `∇_μ ξ^μ = 0` (Carballo-Rubio et al. 2022).
- Classically, unimodular gravity is **equivalent to GR** with `Λ` an integration
  constant; FLRW backgrounds and cosmological perturbations coincide (Basak et al.
  2016), so it is observationally GR-like (modulo energy-conservation caveats).

**Why it matters for PSK. [reframing]**

1. It converts PSK's "dissolves the need for `Λ`" from slogan to **mechanism**: if
   PSK's map is genuinely unimodular, constant vacuum energy should not gravitate in
   it either, and any residual `Λ` is a boundary/integration constant. Honest rider:
   the observed *value* remains unexplained.
2. **York's decomposition is the deepest resonance.** In GR's own initial-value
   formulation (York 1972; Cook 2000), the two physical graviton degrees of freedom
   are the conformally-invariant **shape** of the 3-geometry, while the overall
   scale/volume mode (the conformal factor) is **not** freely specifiable — it is
   fixed by the Hamiltonian constraint — and the trace of the extrinsic curvature
   (mean curvature) plays the role of **time** (York time / CMC slicing). PSK says
   almost exactly this: densification (the scale/volume mode) *is* time, and physics
   lives in the gradient/shape (the wake). "Densification = the scale/time mode,
   wake = the physical shape" is the same division of labor York found inside GR.
3. **The preferred-foliation cost, reframed.** Unimodular gravity's price — in
   Unruh's own words its "key weakness" — is a nondynamical background volume
   element, which ties the fixed volume form to a preferred foliation. That is
   exactly PSK's most-criticized feature (the absolute densification "now," §6). So
   PSK's foliation is not a unique embarrassment; it is the **generic cost** of the
   volume-fixing that buys the `Λ`-as-integration-constant result. PSK pays openly a
   price the unimodular program pays openly.

**The load-bearing open question. [open]** The literature cannot close this, and it
is PSK's to settle: does "space densifies while proper volume is preserved"
*reproduce* GR's result that the volume/scale mode is constraint-fixed and
non-propagating — making PSK a genuine reformulation of GR — or does it *promote*
the volume/trace mode into a real physical degree of freedom, making PSK a distinct
theory? This decides whether PSK is "GR in unusual coordinates" or new physics, and
it is the sharpest technical question this whole exercise surfaces.

**Closest existing formalism, flagged. [open]** Shape dynamics (Barbour, Gomes &
Koslowski) — local spatial scale/volume as *pure gauge*, physics in the
conformally-invariant shape — is the nearest analogue to "densifying space at
constant proper volume," and it trades GR's refoliation freedom for local
scale-freedom via York time. The 2026-07-19 pass did not return a standalone
verified account of the shape-dynamics duality (it surfaced only inside the York
evidence), so it is named as a lead, not cited as settled. Weyl-transverse gravity
(WTDiff), which removes the fixed background volume via an added local Weyl
symmetry, is the other thread worth a dedicated pass.

---

## 6. Honest ledger

**Where the analogy is tight (and helps PSK):**

- PSK is a Dicke-type variable-units theory; its GR-equivalence is *expected* for
  that class, which reframes an admitted non-novelty (`psk_novelty_assessment.md`)
  as respectable lineage rather than coincidence.
- PSK's observables are ratios (`Φ`, redshift), exactly the gauge-invariant content
  Weyl and Duff say is all that can be physical. The framework was already obeying
  the rule.
- Volume preservation gives PSK a principled "unscaled reference" (matter), which is
  what a flat-space theory *needs* to answer the "it's only a coordinate choice"
  objection. The gauge (uniform) / physical (gradient = curvature) split is clean.
- Unimodularity distinguishes PSK from pure conformal theories and connects to the
  zero-metric-entropy result — a real structural asset.

**Where PSK departs, and must declare it:**

- **Preferred foliation.** PSK's densification defines an absolute "now" and a
  one-way arrow (treatise:458-462; `psk_entropic_action.md` §5.2). This is *un-Weyl
  and un-Dicke*: both were built to be generally covariant. PSK trades manifest
  covariance for a substantival densification time. Defensible, but it is the first
  thing a relativist referee circles — though §5.1 reframes it as the *generic*
  price of volume-fixing (Unruh's "key weakness" of unimodular gravity), a shared
  cost rather than a liability unique to PSK.
- **The "is it observable?" charge is answered, not dissolved.** PSK's reply — the
  gradient is curvature, matter breaks the gauge — is sound, but it means PSK's new
  content lives *entirely* in the gradient sector and in whatever matter-referenced
  effects (redshift ratios, the radiometric-age and neutrino bets of
  `psk_novelty_assessment.md` §1) it can make sharp. The uniform densification by
  itself predicts nothing measurable, by PSK's own logic.
- **Frame/observable subtleties are unsettled in the literature**, so PSK should not
  lean on "conformal frames are physically equivalent" as support; the research pass
  refuted the unconditional version of that claim.
- **The Puthoff/VSL sources are fringe-adjacent**; only the narrow, mainstream
  classical-test and units-scaling facts are used here. Dicke (1957), Brans–Dicke
  (1961), and Peebles (2017) are the load-bearing primary citations for §1.

**Net:** the Dicke/Weyl lineage is the right frame for PSK. It costs PSK a novelty
claim it never really had (GR-equivalence), and it *buys* PSK a rigorous account of
why uniform densification is unobservable (gauge), why the wake is not (curvature),
and what plays the role of the outside reference (matter's proper volume). The most
valuable open move is now sharpened (§5.1): decide whether PSK's densification
reproduces GR's constraint-fixed volume mode (a reformulation of GR) or promotes it
to a genuine physical degree of freedom (a distinct theory).

---

## 7. Provenance

The Dicke/Weyl/frame/relational facts in §1–§2 come from a first
adversarially-verified web-research pass (2026-07-18; 21 confirmed sub-claims, 4
refuted). The unimodular / York / cosmological-constant material in §5.1 comes from
a second, targeted pass (2026-07-19; 25 confirmed sub-claims, 0 refuted). The
mapping onto PSK (§3), the gauge/physical split and matter-as-unscaled-reference
reading (§4), the unimodular-not-conformal point (§5), the new post-v43 avenue
(§5.1), and the ledger (§6) are this note's interpretive contribution on top of the
existing PSK corpus. The postulate, metric map, wake, GR-equivalence, and
volume-preservation are Kopit's, per the cited development documents and the v43
treatise, which is the historical record and is left unchanged. This note is
interpretation and positioning, offered as a catalyst; it is not a claim of
completed results, and it is not peer reviewed.

---

## References

1. Dicke, R. H. (1957). "Gravitation without a Principle of Equivalence." *Rev.
   Mod. Phys.* **29**, 363–376. DOI:10.1103/RevModPhys.29.363.
2. Brans, C. & Dicke, R. H. (1961). "Mach's Principle and a Relativistic Theory of
   Gravitation." *Phys. Rev.* **124**, 925.
3. Peebles, P. J. E. (2017). "Robert Dicke and the naissance of experimental
   gravity physics, 1957–1967." *Eur. Phys. J. H.* arXiv:1603.06474.
4. Puthoff, H. E. (2002). "Polarizable-vacuum (PV) representation of general
   relativity." *Found. Phys.* **32**, 927. arXiv:gr-qc/9909037. *(fringe-adjacent;
   cited only for the explicit units-scaling formulas as a formalization of Dicke.)*
5. Unzicker, A. (2007). "Mach's Principle and a Variable Speed of Light."
   arXiv:gr-qc/0511038. *(source of the flat-space "gauge unless curvature" point.)*
6. Weyl, H. (1918). "Gravitation und Elektrizität." *Sitzungsber. Preuss. Akad.
   Wiss.*, 465.
7. Jackson, J. D. & Okun, L. B. (2001). "Historical roots of gauge invariance."
   *Rev. Mod. Phys.* **73**, 663–680. arXiv:hep-ph/0012061. (See also
   O'Raifeartaigh & Straumann, *Rev. Mod. Phys.* **72**, 1, 2000.)
8. Hobson, M. P. & Lasenby, A. N. (2020). "Weyl gauge theories of gravity do not
   predict a second clock effect." *Phys. Rev. D* **102**, 084040.
   arXiv:2009.06407. *(and the 2022 PRD L021501 / 2023 EPJC exchange — debate live.)*
9. Faraoni, V. & Nadeau, S. (2007). "The (pseudo)issue of the conformal frame
   revisited." *Phys. Rev. D* **75**, 023501. arXiv:gr-qc/0612075.
10. Postma, M. & Volponi, M. (2014). "Equivalence of the Einstein and Jordan
    frames." *Phys. Rev. D* **90**, 103516. arXiv:1407.6874.
11. Capozziello, S., Martin-Moruno, P. & Rubano, C. (2010). "Physical
    non-equivalence of the Jordan and Einstein frames." *Phys. Lett. B* **689**,
    117. arXiv:1003.5394.
12. Mannheim, P. D. (2012). "Making the Case for Conformal Gravity." *Found. Phys.*
    **42**, 388. DOI:10.1007/s10701-011-9608-6. arXiv:1101.2186.
13. Duff, M. J. (2002). "Comment on time-variation of fundamental constants."
    arXiv:hep-th/0208093.
14. Barbour, J. — relational / scale-invariant dynamics (absolute scale as an
    unobservable). *(Cited for the relational-reference position; specific paper to
    be pinned — e.g. Barbour & Bertotti (1982), Proc. R. Soc. Lond. A 382, 295.)*
15. De Vicente, J. (2024). "Universe Expanding vs Non-Expanding Interpretation of
    the FLRW Metric." Preprints. DOI:10.20944/preprints202410.2031.v1. *(already in
    `psk_related_work.md` §3; the expansion-as-coordinate-choice thread.)*

*Unimodular / volume-preserving gravity (§5.1):*

16. Unruh, W. G. (1989). "A unimodular theory of canonical quantum gravity." *Phys.
    Rev. D* **40**, 1048. DOI:10.1103/PhysRevD.40.1048. *(Λ as integration constant;
    the "nondynamical background volume element" cost.)*
17. Ellis, G. F. R., van Elst, H., Murugan, J. & Uzan, J.-P. (2011). "On the
    trace-free Einstein equations as a viable alternative to general relativity."
    *Class. Quantum Grav.* **28**, 225007. arXiv:1008.1196.
18. York, J. W. (1972). "Role of Conformal Three-Geometry in the Dynamics of
    Gravitation." *Phys. Rev. Lett.* **28**, 1082. DOI:10.1103/PhysRevLett.28.1082.
19. Cook, G. B. (2000). "Initial Data for Numerical Relativity." *Living Rev.
    Relativity* **3**, 5. arXiv:gr-qc/0007085. *(the conformal factor is fixed by
    the Hamiltonian constraint; mean curvature as time.)*
20. Carballo-Rubio, R., Garay, L. J. & García-Moreno, G. (2022). "Unimodular gravity
    versus general relativity: a status report." *Class. Quantum Grav.* **39**,
    243001. arXiv:2207.08499.
21. Basak, A., Fabre, O. & Shankaranarayanan, S. (2016). *Gen. Rel. Grav.* **48**,
    123. arXiv:1511.01805. *(UG and GR cosmological background and perturbations
    coincide.)*
22. Álvarez, E. & Velasco-Aja, E. (2023). "A primer on unimodular gravity." *Phys.
    Part. Nuclei* **54**, 908. DOI:10.1134/S1063779623050027. arXiv:2301.07641.
    *(WTDiff; the contested claim of quantum Λ-protection.)*
