# Proper Space Kinematics (PSK)
## A Coordinate Densification Framework for Cosmology

---

## Overview

Proper Space Kinematics (PSK) is a reformulation of gravitational physics where cosmological redshift arises from **coordinate densification** rather than spatial expansion. Built from a single postulate, PSK:

- Derives Hubble's law geometrically
- Achieves complete mathematical equivalence with General Relativity
- Resolves the JWST "early galaxy" tension
- Unifies supernova time stretching with extended formation times

**Core Postulate**: Space densifies uniformly at rate c about every point.

```
dρ/dt = H₀ · ρ
```

---

## Key Results

### Derived (Not Fitted)

| Result | Formula | Source |
|--------|---------|--------|
| Wake profile | ∇ρ = -GMρ₀/(c²r²) | PSK 3.1 |
| Strong coupling | G_k = c²r_n/m_n ≈ 7×10³⁸ G | PSK 3.2 |
| SN stretching | Δτ_obs/Δτ_emit = 1+z | PSK 3.2 |
| Coordinate age | t_coord = H₀⁻¹ ln(1+z) | PSK 3.0 |

### JWST Resolution

| Redshift | ΛCDM Age | PSK Coord Time | Gain |
|----------|----------|----------------|------|
| z = 10 | 470 Myr | 34 Gyr | 72× |
| z = 14 | 290 Myr | 39 Gyr | 134× |

---

## Repository Structure

```
proper-space-kinematics/
├── docs/                                 # Development documents & interpretive analysis
│   ├── psk_3_development.md              # PSK 3.0: Axiomatics
│   ├── psk_3_1_development.md            # Wake derivation
│   ├── psk_3_2_development.md            # G_k derivation
│   ├── psk_3_3_development.md            # Schwarzschild equivalence
│   ├── psk_3_4_development.md            # Kerr extension
│   ├── psk_3_5_development.md            # CMB attempt
│   ├── psk_3_complete_framework.md
│   ├── psk_session_summary.md
│   ├── psk_entropic_action.md           # Entropic action (Φ = relative entropy; wake as gradient flow)
│   ├── psk_novelty_assessment.md        # What in PSK is non-derivative (honest audit)
│   ├── psk_rotation_curve_derivation.md # Parameter-free rotation curves: structural no-go
│   └── psk_conformal_gauge.md           # Dicke/Weyl variable-units lineage; gauge vs physical
├── treatise/
│   └── PSK_Treatise_v43_4.md            # PSK treatise, v43.4
├── experiments/
│   └── gaussian_sphere_experiment_plan.md
├── simulators/                           # React visualizations
│   ├── psk_simulator.jsx
│   ├── psk_simulator_v31.jsx
│   ├── psk_simulator_v32.jsx
│   ├── psk_simulator_v33.jsx
│   ├── psk_simulator_v34.jsx
│   └── early_galaxy_figures.jsx
├── paper/
│   └── psk_early_galaxy_paper.md
├── review_response/
│   ├── psk_revision_action_plan.md
│   ├── psk_cmb_roadmap.md
│   └── psk_related_work.md
├── review_scispace/                      # SciSpace AI peer review analysis
│   ├── meta_review.md                    # Key: Synthesized reviewer consensus
│   ├── novelty_report.md                 # Key: Novelty assessment and positioning
│   ├── reviewer_*_report.md              # Individual reviewer reports
│   ├── insights_*.md                     # Literature insights
│   └── *.csv                             # Literature search data
├── CHANGELOG.md
└── README.md
```

---

## Foundations & Interpretive Analysis

A layer of interpretive notes situates PSK against established physics and audits
its claims honestly. Each tags its assertions as *established*, *reframing*, or
*conjecture*.

- **Entropic action** (`docs/psk_entropic_action.md`): the PSK potential is a
  relative entropy, Φ = −c² ln(ρ/ρ∞); the wake is the JKO/Fokker-Planck gradient
  flow of the KL functional, so the wake profile is *derived* rather than adopted
  as an ansatz. Positions PSK against Bianconi, *Gravity from Entropy*.
- **Conformal/gauge lineage** (`docs/psk_conformal_gauge.md`): PSK is a Dicke
  (1957) variable-units theory on flat space, and its uniform densification is a
  Weyl (1918) global rescaling. Matter's proper-volume constancy is the *unscaled
  reference* that makes gradients physical while the uniform mode stays gauge.
  PSK's map is unimodular, not conformal. (Reached independently; Dicke/Weyl are
  prior art surfaced after the fact.)
- **Novelty assessment** (`docs/psk_novelty_assessment.md`): honest audit
  separating genuine, falsifiable content (two bets) from re-description of
  GR/ΛCDM.
- **Rotation-curve derivation** (`docs/psk_rotation_curve_derivation.md`): a
  structural no-go — parameter-free flat rotation curves cannot be derived from
  PSK's additive convergence/divergence balance.

---

## Development Status

**Completed**: Wake derivation, G_k derivation, GR equivalence, JWST resolution

**In Progress**: CMB acoustic peaks, peer review response, entropic-action
formalization

**Open**: parameter-free rotation curves (structural no-go identified);
unimodular-gravity connection to PSK's volume-preserving map (research in progress)

---

## Citation

```bibtex
@misc{kopit2025psk,
  author = {Kopit, M. L.},
  title = {Proper Space Kinematics: A Coordinate Densification Framework},
  year = {2025},
  url = {https://github.com/murr2k/proper-space-kinematics}
}
```

---

*Developed through Claude-Gemini collaborative framework, December 2025*
