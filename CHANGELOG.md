# Changelog

All notable changes to the Proper Space Kinematics (PSK) project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

---

## [Unreleased]

### Added

- `treatise/path_a/psk_path_a_abstract_introduction.md`: draft abstract and
  introduction for the next treatise revision along "Path A" (PSK as a physical
  reading of general relativity: density, flow and shear), reconciled against
  v43.4. Includes a section on what v43.4 changes in the draft (constant-rate
  expansion and its supernova-distance conflict, convergence vocabulary, the
  existing density-to-metric map) and a list of follow-on edits for the rest of
  the treatise. The v43.4 treatise itself is unchanged.

---

## [1.1.0] - 2026-07-19

### Added

- Interpretive analysis layer situating PSK against established physics, with
  claims tagged *established* / *reframing* / *conjecture*:
  - `docs/psk_entropic_action.md`: identifies the PSK potential as a relative
    entropy, Φ = −c² ln(ρ/ρ∞), and derives the wake as the JKO/Fokker-Planck
    gradient flow of the KL functional (closes the treatise's "wake adopted as
    ansatz" open item). Positions PSK against Bianconi, *Gravity from Entropy*
    (arXiv:2408.14391), via the unimodular / zero-metric-entropy observation.
  - `docs/psk_conformal_gauge.md`: positions PSK in the Dicke (1957,
    "Gravitation without a Principle of Equivalence") and Weyl (1918) variable-
    units / gauge-invariance lineage. Uniform densification is a gauge rescaling
    (unobservable from inside); matter's constant proper volume is the unscaled
    reference that breaks the gauge and makes the wake gradient physical (it
    reproduces the Schwarzschild connection). PSK's density-to-metric map is
    unimodular (g_tt·g_rr = −1), not conformal. Backed by an adversarially
    verified literature pass.
  - `docs/psk_novelty_assessment.md`: honest audit of what in PSK is
    non-derivative — two falsifiable bets (a universal radiometric age ceiling;
    continuous mass-proportional neutrino emission) versus re-description of GR/
    ΛCDM.
  - `docs/psk_rotation_curve_derivation.md`: adversarial derivation attempt for
    parameter-free flat rotation curves, with a structural no-go result (PSK's
    additive convergence/divergence cannot produce the nonlinear 1/r acceleration
    flat curves require).
- `treatise/PSK_Treatise_v43_4.md`: PSK treatise, version 43.4.
- `experiments/gaussian_sphere_experiment_plan.md`: Gaussian-sphere experiment
  plan.

### Changed

- README: repository structure updated for the new docs, `treatise/`, and
  `experiments/`; added a "Foundations & Interpretive Analysis" section and
  refreshed development status.

---

## [1.0.1] - 2025-12-24

### Added

- SciSpace AI peer review analysis (review_scispace/)
  - `meta_review.md`: Synthesized reviewer consensus and recommendations
  - `novelty_report.md`: Novelty assessment against existing literature
  - Individual reviewer reports with detailed critiques
  - Literature search data and insights on JWST solutions and alternative cosmologies

---

## [1.0.0] - 2025-12-24

### Added

- Initial release of PSK framework
- Core axiomatics and coordinate densification postulate (PSK 3.0)
- Wake profile derivation from density gradients (PSK 3.1)
- Strong coupling constant G_k derivation (PSK 3.2)
- Schwarzschild metric equivalence proof (PSK 3.3)
- Kerr metric extension (PSK 3.4)
- CMB acoustic peaks preliminary work (PSK 3.5)
- Complete framework documentation
- React-based visualizations and simulators
- Early galaxy paper addressing JWST tension
- Peer review response materials
- CMB roadmap for future development
