# Reviewer 1 Report: Methods & Theory Specialist

## Paper: Resolving the Early Galaxy Maturity Problem via Coordinate Densification

---

## Summary

This paper proposes Proper Space Kinematics (PSK), a reformulation of cosmological dynamics where cosmological redshift arises from exponential coordinate densification (dρ/dt = H₀ρ) rather than spatial expansion. The author claims mathematical equivalence to General Relativity in tested regimes while providing 72-134× more coordinate time for structure formation at z > 10, thereby resolving the JWST early galaxy maturity problem without modifying astrophysical processes. The framework derives Hubble's law, supernova time stretching, and extended high-redshift formation windows from a single postulate, making specific falsifiable predictions about galaxy maturity at extreme redshifts.

---

## Soundness: 3/5

**Justification:**

The theoretical framework shows both strengths and significant weaknesses in mathematical rigor and physical consistency:

**Strengths:**
1. The core densification postulate (Eq. 1) is mathematically well-defined and leads to internally consistent derivations of the redshift-density relation (Eq. 3) and coordinate time formula (Eq. 8).

2. The density-metric mapping (Eqs. 4-5) correctly reproduces the Schwarzschild metric in isotropic coordinates, demonstrating mathematical equivalence to GR in the static spherically symmetric case.

3. The coordinate time calculation t_coord = H₀⁻¹ ln(1+z) follows logically from the exponential densification assumption and provides the claimed factor of 72× more time at z=10.

**Critical weaknesses:**

1. **Incomplete GR equivalence proof**: The paper claims "PSK produces metric tensors mathematically identical to GR solutions" (Section 2.3) but only demonstrates this for the Schwarzschild metric. The claim of equivalence for "rotating sources (Kerr metric) and cosmological solutions (de Sitter)" is asserted without proof. This is a major gap—cosmological solutions are precisely where PSK differs from standard GR, so the equivalence claim needs rigorous demonstration.

2. **State-mapping mechanism lacks rigor**: The supernova stretching derivation (Section 4.2, Eqs. 11-13) introduces the "state-mapping" concept without sufficient mathematical foundation. The claim that "light propagation is not photon travel through expanding space but state-mapping—the geometric intersection of electromagnetic field configurations across density states" is conceptually interesting but:
   - Not derived from Maxwell's equations in the PSK framework
   - Not shown to be consistent with the geometric optics limit
   - The density encoding Δρ_encoded = H₀ρ_s Δτ_s (Eq. 11) appears ad hoc
   - The "transcription-rate mismatch" interpretation (Section 4.4) is qualitative rather than quantitative

3. **CMB is acknowledged but unresolved**: The paper states "the cosmic microwave background presents an open challenge for PSK" (Section 7.2) and "preliminary analysis recovers the correct sound horizon scale (~147 Mpc)" without showing this analysis. For a framework claiming to replace ΛCDM, the absence of CMB predictions is a fundamental incompleteness. The acoustic peak structure, Silk damping, and integrated Sachs-Wolfe effect are precision tests that any viable cosmology must address.

4. **Missing field equations**: PSK introduces a coordinate density field ρ but does not provide:
   - The stress-energy tensor for this field
   - Field equations governing ρ evolution beyond the postulated dρ/dt = H₀ρ
   - How ρ couples to matter and radiation
   - Whether ρ is a scalar field, a geometric quantity, or something else

5. **Unclear ontological status**: The paper oscillates between claiming PSK is "mathematically equivalent to GR" (suggesting a coordinate transformation) and proposing genuinely different physics (extended formation time, different predictions at high-z). If PSK is merely a coordinate choice, it cannot make different predictions. If it proposes new physics, the field equations must be specified.

6. **Structure formation not addressed**: How do density perturbations δρ/ρ evolve in PSK? The paper provides more coordinate time but doesn't show whether perturbation growth rates differ from ΛCDM. This is crucial because:
   - Linear perturbation theory in ΛCDM is well-tested
   - Extended time doesn't automatically mean more structure growth
   - The growth factor D(a) depends on the expansion history

7. **Nucleosynthesis not discussed**: Big Bang Nucleosynthesis depends on the expansion rate during the first few minutes. Does PSK affect the Hubble parameter H(T) as a function of temperature? If so, light element abundances would differ from ΛCDM predictions, which match observations to high precision.

**Specific mathematical concerns:**

- **Equation 3**: The exponential relation 1+z = e^(H₀Δt) is valid only for constant H₀. In ΛCDM, H(z) varies with redshift. Does PSK assume constant H₀ for all time? If so, this contradicts observations of the expansion history.

- **Equation 10**: The "gain factor" comparison assumes ΛCDM's t(z) is the relevant physical time. But if PSK claims equivalence to GR, why would its coordinate time differ from ΛCDM's cosmic time? This suggests PSK is not equivalent to FLRW cosmology, contradicting the equivalence claim.

- **Appendix A.3**: States "All Christoffel symbols match GR exactly" for the Schwarzschild case, but this is expected for any coordinate transformation. The question is whether PSK's cosmological solution matches FLRW's Christoffel symbols, which is not demonstrated.

**Assessment**: The paper presents an interesting idea with some correct mathematical derivations, but the theoretical framework has major gaps in rigor, completeness, and internal consistency. The GR equivalence claim is insufficiently proven, the state-mapping mechanism is not rigorously derived, and critical tests (CMB, BBN, structure formation) are not addressed.

---

## Presentation: 3/5

**Justification:**

**Strengths:**
1. The paper is well-organized with clear section structure and logical flow from introduction through theoretical framework to application.
2. Tables 1-2 effectively present the coordinate time calculations and comparisons to JWST objects.
3. The abstract clearly states the main claim and result.
4. Mathematical notation is generally consistent and well-defined.
5. The discriminating predictions (Section 6) are clearly articulated.

**Weaknesses:**

1. **Critical assumptions not clearly stated**: The paper does not explicitly state:
   - Whether H₀ is constant in PSK or varies with time/density
   - Whether the universe has finite or infinite age in PSK
   - What the boundary conditions are for the coordinate density field
   - Whether PSK applies only to cosmology or also to local gravity

2. **Incomplete derivations**: Several key steps are asserted without proof:
   - "PSK produces metric tensors mathematically identical to GR solutions" (Section 2.3) for cosmological cases
   - "The same density-differential mechanism" produces both effects (Section 4.3) is not rigorously shown
   - "Preliminary analysis recovers the correct sound horizon scale" (Section 7.2) is mentioned but not presented

3. **Confusing ontological claims**: The paper states PSK is "not an alternative to GR but a reformulation with different ontology and identical mathematics in tested regimes" (Section 2.3), but then makes different predictions at high-z. This apparent contradiction needs clarification:
   - If mathematics is identical, predictions must be identical
   - If predictions differ, the mathematics must differ
   - The resolution of this paradox is not clearly explained

4. **Figure/table gaps**: 
   - No figures showing the maturity-redshift predictions (Section 6.2)
   - No diagram illustrating the coordinate densification concept
   - No visualization of the density field around a mass
   - Table 1 would benefit from including ΛCDM predictions for comparison

5. **Terminology inconsistencies**:
   - "Coordinate density" ρ is introduced but its physical dimensions are unclear
   - "Proper Space Kinematics" is not well-motivated as a name
   - "State-mapping" is used without clear definition before Section 4.2

6. **Missing technical details**:
   - How does one measure or compute ρ in practice?
   - What is the relationship between ρ and the metric determinant √(-g)?
   - How does ρ transform under coordinate changes?

7. **References incomplete**: 
   - Only 8 references, several to the same authors (Labbé, Finkelstein, Castellano for observations)
   - No citations to conformal cosmology literature (Dvorský, Austin, Vavryčuk)
   - No citations to alternative time-redshift models (γδCDM)
   - No citations to Early Dark Energy models (Shen et al. 2024, Jiang et al. 2025)
   - Missing foundational GR references (Misner-Thorne-Wheeler, Weinberg, Wald)

**Length and format**: The paper is appropriately concise (~7000 words) but could be improved by:
- Adding a "Related Work" section comparing to alternative cosmologies
- Including figures illustrating key concepts
- Expanding the CMB discussion from one paragraph to a subsection
- Moving some mathematical details to appendices to improve main text flow

**Writing quality**: Generally clear and professional, with occasional issues:
- Some sentences are overly long and complex
- The distinction between "coordinate time" and "proper time" could be clearer
- The abstract's claim of "unifying these phenomena as dual aspects of resolution mapping" is jargon-heavy

**Assessment**: The presentation is adequate but has significant room for improvement in clarity of assumptions, completeness of derivations, and engagement with related literature.

---

## Contribution: 3/5

**Justification:**

**Originality (moderate-to-high):**
The coordinate densification mechanism (dρ/dt = H₀ρ) appears to be genuinely novel in the peer-reviewed literature. While conformal cosmologies and coordinate reinterpretations of FLRW exist, the specific exponential density evolution as a fundamental postulate is new. However:
- The paper does not cite or compare to closely related work (conformal cosmologies, modified time-redshift models)
- The degree of novelty is therefore difficult to assess without this comparison
- If PSK is merely a coordinate transformation of FLRW, the novelty is limited to interpretation

**Significance (moderate):**
The contribution is potentially significant if validated, but current limitations reduce impact:

*Positive aspects:*
1. Addresses an important problem (JWST early galaxy tension)
2. Proposes a unified explanation for multiple phenomena
3. Makes falsifiable predictions
4. Achieves theoretical economy (single postulate, no new parameters)

*Limiting factors:*
1. **CMB unresolved**: Without demonstrating CMB compatibility, PSK cannot be considered a viable alternative to ΛCDM. This is the most critical limitation.
2. **Incomplete comparison to alternatives**: Early Dark Energy (EDE) is the leading proposed solution to the JWST tension in the peer-reviewed literature (Shen et al. 2024, MNRAS; Jiang et al. 2025, PRD). The paper does not cite or compare to EDE, making it difficult to assess PSK's relative merits.
3. **Mathematical incompleteness**: The lack of field equations, structure formation analysis, and BBN discussion means PSK is currently a sketch rather than a complete theory.
4. **Unclear testability**: While Section 6 proposes discriminating tests, it's unclear whether these would distinguish PSK from other alternatives (e.g., EDE also predicts shallower maturity decline at high-z).

**Comparison to state-of-the-art:**

Current leading explanations for JWST tension:
1. **Astrophysical**: Enhanced star formation efficiency, bursty feedback-free starbursts, AGN contamination (mainstream view)
2. **Cosmological**: Early Dark Energy (leading alternative cosmology)
3. **Observational**: Photometric redshift errors, SED template uncertainties

PSK's contribution relative to these:
- More radical than astrophysical explanations (reinterprets expansion itself)
- More fundamental than EDE (single postulate vs. new scalar field)
- Makes different predictions than observational systematics (predicts real maturity, not measurement errors)

However, PSK's contribution is diminished by:
- Not engaging with EDE literature
- Not demonstrating advantages over EDE
- Not addressing EDE's additional success (H₀ tension resolution)

**Incremental vs. substantial:**
If validated, PSK would be a **substantial** contribution—a paradigm shift in cosmological interpretation. However, in its current form, it is **incomplete** and cannot yet be evaluated as a complete theory.

**Assessment**: The contribution is moderately original and potentially significant, but limited by incompleteness (CMB, BBN, structure formation), insufficient engagement with competing alternatives (EDE), and unclear advantages over existing proposals.

---

## Strengths

1. **Theoretical elegance**: Deriving Hubble's law, GR equivalence (in static cases), supernova stretching, and extended formation time from the single postulate dρ/dt = H₀ρ is conceptually appealing and demonstrates theoretical economy.

2. **Clear falsifiable predictions**: The maturity-redshift relation (M ∝ ln(1+z) vs. ΛCDM's steep decline) and the prediction of mature galaxies at arbitrarily high redshift are specific and testable with near-future observations.

3. **Addresses a timely problem**: The JWST early galaxy tension is one of the most discussed issues in current cosmology, making this a topical contribution.

4. **No fine-tuning**: PSK uses only the measured Hubble constant H₀ and introduces no new adjustable parameters, which is a significant advantage over models requiring parameter tuning.

5. **Correct Schwarzschild derivation**: The density-metric mapping (Eqs. 4-5) correctly reproduces the Schwarzschild metric in isotropic coordinates, demonstrating mathematical competence in the static case.

6. **Quantitative predictions**: Table 1 provides specific numbers for coordinate time at various redshifts, enabling concrete comparison to observations.

7. **Unified mechanism**: The attempt to explain both supernova stretching and extended formation time as aspects of the same density-differential mechanism shows conceptual ambition.

8. **Acknowledges limitations**: The paper explicitly states that CMB is "an open challenge" (Section 7.2), showing intellectual honesty about the framework's current incompleteness.

---

## Weaknesses

1. **CMB not resolved (critical)**: The cosmic microwave background is the most precisely tested prediction of ΛCDM cosmology. The paper acknowledges CMB as "an open challenge" but provides no roadmap for resolution. Without demonstrating CMB compatibility:
   - PSK cannot be considered a viable alternative to ΛCDM
   - The framework remains speculative rather than predictive
   - Publication in a top-tier journal is unlikely
   **This is a showstopper for acceptance in current form.**

2. **Incomplete GR equivalence proof**: The paper claims mathematical equivalence to GR but only demonstrates this for the Schwarzschild metric. The claim of equivalence for cosmological solutions (FLRW, de Sitter) is asserted without proof. Since cosmology is where PSK differs from ΛCDM, this equivalence claim needs rigorous demonstration or withdrawal.

3. **State-mapping mechanism lacks rigor**: The supernova stretching derivation (Section 4.2) introduces "state-mapping" without deriving it from Maxwell's equations or geometric optics. The density encoding Δρ = H₀ρ_s Δτ_s appears ad hoc. The claim that this is "not time dilation" but "transcription-rate mismatch" is qualitative and not mathematically justified.

4. **Missing field equations**: PSK introduces a coordinate density field ρ but does not provide:
   - Stress-energy tensor for ρ
   - Field equations beyond dρ/dt = H₀ρ
   - Coupling to matter and radiation
   - Physical interpretation (scalar field? geometric quantity?)
   Without these, PSK is not a complete physical theory.

5. **Structure formation not addressed**: The paper provides more coordinate time but doesn't analyze whether density perturbations grow differently in PSK. This is crucial because:
   - Extended time ≠ more structure growth necessarily
   - Linear perturbation theory is well-tested in ΛCDM
   - Growth factor D(a) depends on expansion history
   Without this analysis, the claim that PSK resolves the JWST tension is incomplete.

6. **BBN not discussed**: Big Bang Nucleosynthesis depends on H(T) during the first minutes. Does PSK affect this? If so, light element abundances would differ from observations. If not, why not? This omission is a significant gap.

7. **Insufficient literature engagement**: The paper cites only 8 references and does not engage with:
   - Conformal cosmology literature (Dvorský, Austin, Vavryčuk) proposing similar exponential Hubble laws
   - Modified time-redshift models (γδCDM by Binici et al. 2024)
   - Early Dark Energy models (Shen et al. 2024, Jiang et al. 2025)—the leading alternative explanation for JWST tension
   - Coordinate reinterpretations of FLRW (De Vicente 2024, Cody 2024)
   This makes it impossible to assess PSK's novelty and advantages relative to existing work.

8. **Unclear ontological status**: The paper claims PSK is "not an alternative to GR but a reformulation with different ontology and identical mathematics in tested regimes" (Section 2.3), yet makes different predictions at high-z. This is contradictory:
   - If mathematics is identical, predictions must be identical
   - If predictions differ, mathematics must differ
   The resolution of this paradox needs clarification.

9. **Constant H₀ assumption**: Equation 3 (1+z = e^(H₀Δt)) assumes constant H₀, but ΛCDM has H(z) varying with redshift. Does PSK assume constant H₀ for all time? If so, this contradicts observations of the expansion history. If not, Eq. 3 is incorrect.

10. **No supplementary materials or code**: The paper mentions "preliminary analysis" of CMB sound horizon but provides no code, data, or supplementary materials to verify claims.

11. **Missing comparisons to JWST data**: While Table 2 lists JWST objects, the paper does not:
    - Compare predicted vs. observed stellar masses quantitatively
    - Show whether PSK predictions match metallicity observations
    - Analyze morphological features in PSK framework
    - Compare to photometric redshift uncertainties

12. **Gain factor interpretation unclear**: Table 1 shows PSK provides 72× more time at z=10, but:
    - Is this physical time or coordinate time?
    - Do astrophysical processes run 72× longer?
    - If not, how does extended coordinate time help galaxy formation?
    - The paper doesn't clearly explain the physical mechanism

---

## Suggestions

### Essential for acceptance:

1. **Provide CMB analysis or roadmap**: Either:
   - Demonstrate that PSK reproduces CMB acoustic peaks, Silk damping, and ISW effect, OR
   - Provide a detailed roadmap explaining in principle how PSK could accommodate CMB observations, OR
   - Acknowledge that PSK is currently incomplete and position the paper as "preliminary framework" rather than complete alternative to ΛCDM

2. **Prove or withdraw GR equivalence claim**: Either:
   - Rigorously demonstrate that PSK's cosmological solutions match FLRW's Christoffel symbols and field equations, OR
   - Clarify that PSK is equivalent to GR only in static cases and differs in cosmology, OR
   - Provide field equations showing how PSK modifies Einstein's equations

3. **Derive state-mapping from first principles**: Either:
   - Derive the supernova stretching from Maxwell's equations in PSK framework, OR
   - Show that state-mapping follows from geometric optics, OR
   - Acknowledge that this is a postulate rather than a derivation

4. **Add comprehensive "Related Work" section**: Compare PSK to:
   - Conformal cosmologies (Dvorský 2023, 2025; Austin 2025)
   - Modified time-redshift models (γδCDM)
   - Early Dark Energy (Shen et al. 2024, Jiang et al. 2025)
   - Coordinate reinterpretations (De Vicente 2024, Cody 2024)
   - Explain PSK's advantages and differences

5. **Address structure formation**: Analyze how density perturbations δρ/ρ evolve in PSK and whether growth rates differ from ΛCDM.

### Strongly recommended:

6. **Discuss BBN**: Explain whether PSK affects nucleosynthesis predictions and light element abundances.

7. **Clarify ontological status**: Resolve the apparent contradiction between "identical mathematics" and "different predictions."

8. **Specify field equations**: Provide stress-energy tensor for ρ, field equations, and coupling to matter/radiation.

9. **Add figures**: Include:
   - Diagram illustrating coordinate densification concept
   - Plot of maturity-redshift predictions (PSK vs. ΛCDM vs. EDE vs. data)
   - Visualization of density field around a mass
   - Comparison of coordinate time vs. cosmic time

10. **Quantitative comparison to JWST data**: Show predicted vs. observed stellar masses, metallicities, and morphologies for specific objects.

11. **Clarify constant H₀ assumption**: Explain whether H₀ is constant in PSK or varies with time/density, and how this affects Eq. 3.

12. **Expand references**: Add citations to foundational GR texts, conformal cosmology literature, EDE papers, and alternative cosmology reviews.

### Additional improvements:

13. **Discuss horizons and causality**: How does PSK affect particle and event horizons? Does the "eternal densification" create causality issues?

14. **Address dark energy**: Does PSK require dark energy? If not, how does it explain the accelerated expansion observed at z < 1?

15. **Provide code/data**: Make available any code used for CMB preliminary analysis, coordinate time calculations, or other computations.

16. **Split into two papers**: Consider:
    - Paper 1: "Proper Space Kinematics: Theoretical Framework" (theory, GR equivalence, CMB)
    - Paper 2: "Application of PSK to JWST Early Galaxy Problem" (application, predictions, tests)

---

## Questions

1. **GR equivalence**: You claim PSK produces "metric tensors mathematically identical to GR solutions" for cosmological cases (Section 2.3), but only prove this for Schwarzschild. Can you provide a rigorous proof that PSK's cosmological solution matches FLRW, or clarify that equivalence holds only in static cases?

2. **Field equations**: What are the field equations governing the coordinate density field ρ beyond the postulated dρ/dt = H₀ρ? What is the stress-energy tensor for ρ, and how does it couple to matter and radiation?

3. **Constant H₀**: Does PSK assume H₀ is constant for all time, or does it vary with redshift as in ΛCDM? If constant, how do you reconcile this with observations of the expansion history? If varying, how does this affect Eq. 3?

4. **CMB acoustic peaks**: You mention "preliminary analysis recovers the correct sound horizon scale (~147 Mpc)" but provide no details. Can you show this calculation and explain how PSK reproduces the full CMB acoustic peak structure?

5. **State-mapping mechanism**: Can you derive the supernova stretching (Eqs. 11-13) from Maxwell's equations or geometric optics in the PSK framework, rather than postulating the density encoding Δρ = H₀ρ_s Δτ_s?

6. **Structure formation**: How do density perturbations δρ/ρ evolve in PSK? Do perturbation growth rates differ from ΛCDM? If extended coordinate time doesn't affect growth rates, how does it help structure formation?

7. **BBN implications**: Does PSK affect the Hubble parameter H(T) during Big Bang Nucleosynthesis? If so, do light element abundances differ from ΛCDM predictions? If not, why not?

8. **Physical mechanism**: Table 1 shows PSK provides 72× more coordinate time at z=10. Does this mean astrophysical processes run 72× longer? If not, what is the physical mechanism by which extended coordinate time enables more galaxy maturity?

9. **Comparison to EDE**: Early Dark Energy (Shen et al. 2024, Jiang et al. 2025) is the leading alternative explanation for JWST tension in peer-reviewed literature. How do PSK's predictions differ from EDE's? What are PSK's advantages over EDE?

10. **Ontological status**: You state PSK has "identical mathematics in tested regimes" to GR (Section 2.3) but makes different predictions at high-z. If the mathematics is identical, how can predictions differ? Please clarify whether PSK is:
    - A coordinate transformation of FLRW (diffeomorphism)
    - A new physical theory with different field equations
    - Something else

11. **Coordinate density measurement**: How would one measure or compute ρ in practice? What are its physical dimensions? How does it transform under coordinate changes?

12. **Dark energy**: Does PSK require dark energy to explain accelerated expansion at z < 1? If not, how does PSK explain this observation?

13. **Horizons**: How does PSK affect particle and event horizons? Does the "eternal densification" (no Big Bang) create causality issues?

14. **Comparison to conformal cosmologies**: Conformal cosmology models (Dvorský 2023, 2025) also produce exponential Hubble laws and claim to fit supernova data. How does PSK differ from these models? What are PSK's advantages?

15. **Testability**: You propose testing PSK via maturity-redshift relations at z > 12. Would this test distinguish PSK from EDE, which also predicts shallower maturity decline? What observations would uniquely support PSK?

---

## Rating: 4/10 (Reject, but encourage resubmission after major revisions)

**Justification:**

This paper presents a genuinely interesting and potentially important idea—that cosmological redshift could arise from coordinate densification rather than spatial expansion, thereby resolving the JWST early galaxy tension. The theoretical elegance of deriving multiple phenomena from a single postulate (dρ/dt = H₀ρ) is appealing, and the falsifiable predictions are well-articulated.

**However, the paper has critical gaps that prevent acceptance in current form:**

1. **CMB not resolved**: This is a showstopper. Any alternative to ΛCDM must address the CMB, which is the most precisely tested cosmological observable. The paper acknowledges this as "an open challenge" but provides no roadmap for resolution.

2. **Incomplete theory**: PSK lacks field equations, structure formation analysis, and BBN discussion. It is currently a sketch rather than a complete physical theory.

3. **Insufficient rigor**: The GR equivalence claim is not proven for cosmological cases, and the state-mapping mechanism is not derived from first principles.

4. **Missing literature engagement**: The paper does not cite or compare to closely related work (conformal cosmologies, EDE, modified time-redshift models), making it impossible to assess novelty and advantages.

**Recommendation:**

**Reject** the paper in its current form, but **strongly encourage resubmission** after addressing the critical issues above. With major revisions—particularly CMB analysis, complete field equations, structure formation discussion, and comprehensive literature comparison—this could become a significant contribution to cosmology.

The core idea has merit and originality, but the execution is incomplete. I would be happy to review a substantially revised version that addresses these concerns.

**Key requirements for resubmission:**
1. CMB analysis or detailed roadmap for CMB compatibility
2. Complete field equations for the coordinate density field
3. Structure formation and BBN analysis
4. Comprehensive comparison to EDE and conformal cosmologies
5. Rigorous proof or clarification of GR equivalence claim

---

## Confidence: 4/5 (High confidence)

I am confident in this assessment based on:
- Strong background in general relativity and cosmology
- Familiarity with JWST observations and the early galaxy tension
- Understanding of CMB physics and precision cosmological tests
- Experience with alternative cosmological frameworks

My confidence is not perfect (5/5) because:
- The coordinate densification concept is genuinely novel, and there may be aspects I haven't fully grasped
- The state-mapping mechanism could potentially be justified in ways not apparent from the current presentation
- There may be literature on similar ideas that I'm not aware of

However, I am highly confident that the CMB incompleteness, missing field equations, and insufficient literature engagement are major issues that must be addressed before publication.

---

**Reviewer 1 (Methods & Theory Specialist)**
