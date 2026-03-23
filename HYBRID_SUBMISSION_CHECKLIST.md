# Hybrid Submission Checklist (bioRxiv + JEI)

Goal: publish quickly via bioRxiv, then submit a refined version to JEI.

## Strategy
1. Post a scientifically transparent preprint first (bioRxiv).
2. Incorporate feedback and submit journal-formatted manuscript to JEI.
3. Keep all versions reproducible and version-tagged.

## Phase 1: Preprint Readiness (bioRxiv)

### A. Must-complete blockers
1. Fill placeholders in `final_report.Rmd` for Data Availability and Code Availability.
2. Complete `METHODS_COMMANDS.md` with exact commands and versions.
3. Resolve `gene_*` IDs to annotation-linked IDs (locus tags/gene names).
4. Keep explicit QC caveat about low assignment rate and mitigation notes.

### B. Scientific quality checks
1. Verify DE summary numbers match `Differential_Expression_Results.csv`.
2. Verify assignment metrics match:
   - `results/gene_counts.txt.summary`
   - `multiqc_data/multiqc_general_stats.txt`
   - `multiqc_data/multiqc_featureCounts.txt`
3. Confirm all figure/table captions are manuscript-ready.

### C. Preprint package assembly
1. Generate final manuscript PDF from `final_report.Rmd`.
2. Prepare supplementary files:
   - `METHODS_COMMANDS.md`
   - `Differential_Expression_Results.csv`
   - QC summary tables (selected, non-sensitive)
3. Tag repository release (for example `v1.0-preprint`).

### D. Submit to bioRxiv
1. Upload manuscript and supplements.
2. Add repository/release link in preprint metadata.
3. Record DOI and add it back into `final_report.Rmd` and `README.md`.

## Phase 2: JEI Submission Readiness

### A. Post-preprint refinement
1. Integrate advisor/peer comments and any bioRxiv feedback.
2. Strengthen Discussion with literature-linked interpretation of mapped genes.
3. Ensure age-level clarity while keeping scientific rigor.

### B. JEI-specific formatting pass
1. Align manuscript sections and formatting to JEI instructions.
2. Prepare cover letter focused on novelty + learning contribution.
3. Final language/grammar proof pass.

### C. JEI package assembly
1. Manuscript file (JEI-required format).
2. Figures and tables in required formats.
3. Data/code availability statements with active links.
4. Any required author/ethics forms.

### D. Submit to JEI
1. Submit package.
2. Archive submission date, version tag, and response timeline.

## Versioning Rules
1. `v1.0-preprint`: submitted to bioRxiv.
2. `v1.1-revision`: post-feedback revision.
3. `v2.0-jei-submit`: JEI submission version.

## Confidentiality Guardrails
1. Keep raw FASTQ/BAM out of public repo unless explicitly required.
2. Publish only processed outputs needed for reproducibility.
3. Re-check repository contents before every release.

## Immediate Next 5 Actions
1. Complete `METHODS_COMMANDS.md` with exact upstream commands.
2. Resolve gene ID mapping from `gene_*` to annotation-linked names.
3. Replace all availability placeholders in `final_report.Rmd`.
4. Render final manuscript PDF and verify consistency.
5. Create and publish release tag `v1.0-preprint`.
