# Submission Plan: JEI and bioRxiv

This plan provides two publication pathways for the current E. coli RNA-seq project.
Use this as an execution checklist.

## Current State Snapshot
1. Manuscript-style report exists: `final_report.Rmd`.
2. Differential expression output exists: `Differential_Expression_Results.csv`.
3. Quantification and QC outputs exist under `results/` and `multiqc_data/`.
4. Reproducibility command template exists: `METHODS_COMMANDS.md`.
5. Repository URL: https://github.com/yourname/Ecoli-Genomics-Project

## Blocking Items Before Any Submission
1. Replace all availability placeholders in `final_report.Rmd`.
2. Complete `METHODS_COMMANDS.md` with exact upstream commands and versions.
3. Resolve generic DE identifiers (`gene_1`, `gene_2`, ...) to annotation-linked IDs.
4. Add pathway/literature-linked interpretation for top significant genes.
5. Add explicit explanation/mitigation of low assignment rate (1.7945%).

## Path A: Journal of Emerging Investigators (JEI)

### Why this path
1. Strong first-publication training with structured peer review.
2. Student-friendly process with emphasis on writing quality and scientific reasoning.

### JEI package checklist
1. Title page and author metadata (as required by JEI).
2. Manuscript sections: Abstract, Introduction, Methods, Results, Discussion, References.
3. Figure files (volcano plot and any additional QC figure panels).
4. Table files (top DE genes and summary metrics).
5. Data/code availability statement with active links.
6. Cover letter summarizing novelty and educational context.

### JEI readiness criteria
1. Methods are reproducible from raw to DE table.
2. Discussion ties findings to prior literature.
3. Limitations and QC caveats are explicitly transparent.
4. Grammar and formatting pass completed.

## Path B: bioRxiv

### Why this path
1. Fast public visibility and timestamped dissemination.
2. Citation-ready preprint while journal submission proceeds.

### bioRxiv package checklist
1. Manuscript PDF generated from `final_report.Rmd` (final formatting pass).
2. Supplementary methods/command log (`METHODS_COMMANDS.md`).
3. Supplementary tables (DE results and QC summaries).
4. Public repository link for code and processed outputs.
5. Data availability with repository accession identifiers.

### bioRxiv readiness criteria
1. No unresolved placeholders.
2. No ambiguous methods.
3. All references and claims are supportable.
4. Figure/table legends are publication-grade.

## Internal Scientific QA Pass (Recommended)
1. Recompute significant gene counts directly in R and verify against manuscript values.
2. Verify consistency among:
   - `results/gene_counts.txt.summary`
   - `multiqc_data/multiqc_general_stats.txt`
   - `multiqc_data/multiqc_featureCounts.txt`
3. Confirm manuscript text matches actual numeric outputs.
4. Confirm all file paths and links resolve.

## 72-Hour Execution Plan

### Day 1
1. Complete `METHODS_COMMANDS.md`.
2. Resolve DE ID mapping to annotation-linked names.
3. Update Results and Discussion with mapped biological identities.

### Day 2
1. Add literature-linked interpretation and citation polish.
2. Finalize Data and Code Availability with actual links/accessions.
3. Run full manuscript QA and consistency checks.

### Day 3
1. Prepare submission-specific formatting (JEI or bioRxiv).
2. Create final PDF and supplementary bundle.
3. Submit and archive submission metadata.

## Decision Guide
1. Choose JEI first if mentorship-style peer review is your priority.
2. Choose bioRxiv first if rapid visibility is your priority.
3. Hybrid strategy: post on bioRxiv, then submit to journal (if journal policy allows).

## Security and Data Handling Notes
1. Do not upload raw FASTQ/BAM to public GitHub unless policy requires and storage is appropriate.
2. Keep only processed outputs and scripts in the portfolio repository.
3. Confirm institutional or advisor policy before public data release.
