# Ecoli-Genomics-Project

## Overview
This repository contains a professional RNA-seq differential expression workflow comparing transgenic and wild-type *E. coli*.

## Repository URL
https://github.com/yourname/Ecoli-Genomics-Project

## Project Goals
1. Quantify gene-level expression from aligned RNA-seq data.
2. Identify differentially expressed genes using DESeq2.
3. Produce publication-ready reporting artifacts.

## Repository Contents
1. `final_report.Rmd`: manuscript-style report source.
2. `Differential_Expression_Results.csv`: differential expression output table.
3. `results/gene_counts.txt`: gene-level count output from featureCounts.
4. `results/gene_counts.txt.summary`: assignment summary.
5. `results/de_geneid_mapping_provisional.csv`: provisional synthetic-to-geneid mapping.
6. `results/Differential_Expression_Results_mapped_provisional.csv`: merged DE results with provisional mapping.
7. `multiqc_data/`: MultiQC parsed data tables.

## Upstream Pipeline Summary
1. Read generation and quality control.
2. Alignment to the *E. coli* reference genome.
3. Gene quantification with featureCounts.
4. Differential expression analysis in R with DESeq2.
5. QC aggregation using MultiQC.

## Reference Files
1. Genome FASTA: `reference/GCF_000005845.2_ASM584v2_genomic.fna`
2. Annotation GTF: `reference/GCF_000005845.2_ASM584v2_genomic.gtf`

## Reproducibility Notes
1. Record exact software versions and run commands before external submission.
2. Include accession identifiers and release links in the Data Availability section of the report.
3. Complete `METHODS_COMMANDS.md` with exact commands and non-default parameters.
4. Confirm provisional mapping outputs against original DESeq2 inputs prior to publication.

## Pre-Submission Checklist
1. Replace all placeholders in `final_report.Rmd` (Data/Code Availability).
2. Verify command reproducibility in `METHODS_COMMANDS.md`.
3. Map generic differential expression IDs to annotation-linked gene symbols/locus tags.
4. Add pathway/literature-backed interpretation for top significant genes.
5. Address low assignment-rate caveat explicitly in manuscript narrative.

## Data Policy
This repository is intended for code and processed outputs.
Large raw sequencing and alignment binaries are excluded via `.gitignore`.

## Citation
If you use or adapt this workflow, cite:
1. Love et al., 2014 (DESeq2)
2. Liao et al., 2014 (featureCounts)
3. Ewels et al., 2016 (MultiQC)
