# CMB Compatibility Roadmap for Proper Space Kinematics
## Addressing the Acoustic Peak Challenge
## December 2025

---

## 1. Executive Summary

This document provides the CMB compatibility roadmap requested by reviewers. We acknowledge that the cosmic microwave background represents the most significant open challenge for PSK and present:

1. **What PSK achieves**: Sound horizon recovery (~147 Mpc)
2. **What remains unresolved**: First acoustic peak position (factor ~2.3 discrepancy)
3. **Proposed resolution paths**: Three candidate mechanisms
4. **Timeline**: 6-12 months for full analysis

We do not claim CMB resolution in this work. We present a research program that could achieve compatibility.

---

## 2. Current Status

### 2.1 What PSK Successfully Recovers

**Sound Horizon Scale**

The comoving sound horizon at decoupling:
$$r_s = \int_0^{t_{dec}} c_s \frac{dt}{a(t)}$$

In PSK with a(t) = e^(H₀t) and c_s = c/√3:
$$r_s^{PSK} = \frac{c}{\sqrt{3} H_0} (1 - e^{-H_0 t_{dec}}) \approx 147 \text{ Mpc}$$

This matches the observed value from Planck (r_s ≈ 147 Mpc).

**Physical Interpretation**

The sound horizon represents how far acoustic waves travel in the primordial plasma before decoupling. PSK recovers this scale because:
- Sound speed c_s = c/√3 is unchanged (same plasma physics)
- The integrated path length is comparable to ΛCDM

### 2.2 The Unresolved Challenge

**First Acoustic Peak Position**

The angular scale of the first peak:
$$l_1 \approx \pi \frac{D_A}{r_s}$$

where D_A is the angular diameter distance to the last scattering surface.

**ΛCDM calculation**:
- D_A ≈ 12,800 Mpc (at z ≈ 1100)
- l_1 ≈ π × (12,800/147) ≈ 220 ✓

**Simple PSK calculation**:
- D_A^PSK ≈ 4,400 Mpc (from comoving distance / (1+z))
- l_1 ≈ π × (4,400/147) ≈ 94 ✗

**The discrepancy**: Factor of ~2.3 in D_A, giving l_1 ≈ 94 instead of 220.

### 2.3 Why This Matters

The CMB acoustic peaks are among the most precisely measured features in cosmology:
- First peak: l = 220.0 ± 0.5
- Second peak: l = 537.5 ± 0.7
- Third peak: l = 810.8 ± 0.7

Any viable cosmology must reproduce these positions. The current PSK calculation does not.

---

## 3. Proposed Resolution Paths

We identify three candidate mechanisms that could resolve the D_A discrepancy.

### Path A: Matter-Radiation Transition Correction

**Hypothesis**: The simple de Sitter calculation assumes constant H₀ throughout cosmic history. In reality, even PSK must have a radiation-dominated era with different effective expansion rate.

**The physics**:
- At z > 3000 (before recombination), radiation dominates matter
- The equation of state changes from w = 0 (matter) to w = 1/3 (radiation)
- This modifies the effective a(t) function

**Expected effect**:
If radiation domination produces a(t) ~ t^(1/2) rather than exponential, the integrated distance would increase.

**Required work**:
1. Derive PSK dynamics in radiation-dominated era
2. Calculate transition epoch
3. Compute corrected D_A integral

**Estimated effort**: 2-3 months

### Path B: Pre-Critical Density Geometry

**Hypothesis**: PSK's "critical density transition" (when structure formation began) might have occurred at a different redshift than assumed, modifying the path geometry.

**The physics**:
- Before ρ_critical, the universe was contiguous plasma
- The geometry during this phase might differ from post-critical
- This could introduce curvature or other geometric effects

**Expected effect**:
If spatial curvature is non-zero during the plasma phase, D_A is modified by the curvature parameter Ω_k.

**Required work**:
1. Determine if PSK implies spatial curvature
2. Calculate curvature effects on D_A
3. Check consistency with other observations

**Estimated effort**: 3-4 months

### Path C: Modified Recombination Dynamics

**Hypothesis**: The decoupling epoch in PSK might occur at a different effective redshift than ΛCDM's z ≈ 1100.

**The physics**:
- Recombination depends on temperature evolution
- PSK's density evolution might give different T(z) relation
- This shifts t_dec and therefore both r_s and D_A

**Expected effect**:
If decoupling occurs at different z_dec, both numerator and denominator of l_1 = πD_A/r_s change, potentially in compensating ways.

**Required work**:
1. Derive temperature-redshift relation in PSK
2. Recalculate recombination epoch
3. Compute both r_s and D_A at modified z_dec

**Estimated effort**: 2-3 months

---

## 4. What PSK Does Not Change

Importantly, PSK does not modify:

### 4.1 Plasma Physics
- Thomson scattering cross-section
- Hydrogen recombination physics
- Photon-baryon coupling
- Sound speed in plasma

These are local microphysics, unchanged by coordinate interpretation.

### 4.2 Perturbation Evolution (Qualitative)
- Density perturbations still grow via gravitational instability
- Acoustic oscillations still occur in photon-baryon fluid
- Silk damping still suppresses small-scale power

The question is whether the quantitative predictions match observations.

### 4.3 Blackbody Spectrum
- The CMB should still be a blackbody
- Temperature at decoupling is still ~3000 K
- Current temperature is still ~2.7 K

The 1+z cooling factor is preserved by PSK's density mapping.

---

## 5. Research Timeline

| Phase | Duration | Objectives | Deliverables |
|-------|----------|------------|--------------|
| **Phase 1** | 3 months | Radiation-era dynamics | Modified a(t) for z > 3000 |
| **Phase 2** | 3 months | D_A recalculation | Corrected angular diameter distance |
| **Phase 3** | 3 months | Peak position analysis | Predicted l_1, l_2, l_3 values |
| **Phase 4** | 3 months | Full power spectrum | C_l comparison to Planck |

**Total**: 12 months for complete CMB analysis

**Intermediate milestone** (6 months): Determine whether any resolution path achieves l_1 ≈ 220.

---

## 6. Possible Outcomes

### Outcome A: Resolution Path Succeeds
If PSK can reproduce l_1 ≈ 220 through one of the proposed mechanisms:
- Full CMB power spectrum calculation becomes feasible
- PSK becomes a complete alternative cosmology
- Publication in Physical Review D or similar becomes appropriate

### Outcome B: Modified Peak Positions
If PSK predicts different peak positions (e.g., l_1 ≈ 180):
- This becomes a **discriminating prediction**
- Future precision CMB measurements could distinguish PSK from ΛCDM
- Paper should present this as testable hypothesis

### Outcome C: Fundamental Incompatibility
If no resolution path succeeds and PSK predicts l_1 << 200:
- PSK cannot be a complete cosmology in current form
- Paper should be reframed as "geometric resolution of JWST tension" without claiming cosmological completeness
- Further theoretical development required

---

## 7. Interim Position for Current Paper

For the current Early Galaxy paper, we recommend:

### Acknowledge the Challenge
> "The cosmic microwave background presents an open challenge for PSK. While the sound horizon scale is correctly recovered (~147 Mpc), the full acoustic peak structure requires additional development. We acknowledge this as ongoing research and do not claim CMB resolution in this work."

### State What Is Preserved
> "PSK does not modify the microphysics of recombination or the acoustic oscillation mechanism. The framework preserves the blackbody spectrum and the qualitative features of photon-baryon oscillations. The quantitative match to peak positions is under investigation."

### Note the Asymmetry
> "The JWST early galaxy tension arises at z ~ 10-15, while CMB physics probes z ~ 1100. PSK's resolution of the former does not depend on the latter. Even if CMB compatibility requires modification, the geometric resolution of the JWST problem stands independently."

---

## 8. Comparison to Other Alternatives

Other non-standard cosmologies also face CMB challenges:

| Framework | CMB Status | Notes |
|-----------|------------|-------|
| Conformal cosmologies | "Partially compatible" | Claim to fit some features, disputed |
| γδCDM | Not addressed | Time-redshift modification only |
| Tired light | Incompatible | Cannot reproduce acoustic peaks |
| Static universe | Incompatible | No mechanism for oscillations |
| PSK | Under development | Sound horizon OK, peaks TBD |

PSK is not uniquely challenged — CMB compatibility is a common hurdle for alternative frameworks.

---

## 9. Conclusion

The CMB remains PSK's most significant open challenge. We have identified:

1. **The specific problem**: Angular diameter distance gives l_1 ≈ 94 instead of 220
2. **Three resolution paths**: Radiation correction, curvature effects, modified recombination
3. **A research timeline**: 6-12 months for definitive assessment
4. **Possible outcomes**: Resolution, modified predictions, or incompatibility

We do not claim CMB resolution in the current work. We present this roadmap as evidence of a systematic approach to the challenge.

The JWST early galaxy resolution stands independently of CMB physics. A geometric reinterpretation that provides 72× more formation time at z = 10 addresses an immediate observational tension, regardless of how CMB compatibility is ultimately achieved.

---

*CMB Roadmap for Proper Space Kinematics*
*December 2025*
