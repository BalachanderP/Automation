---
name: Review Current Files
description: "Review specified files for correctness, consistency, quality, and maintainability."
argument-hint: "Enter target file paths; optionally specify a focus area or severity threshold"
agent: ask
---
# Review Current Files

Review these target files: ${input:review_targets:Enter file paths or identify files attached to this chat}

Optional focus area or minimum severity: ${input:review_focus:Leave blank for a general review}

Assess correctness, structure, consistency, completeness, readability, maintainability, and applicable repository standards. Give specific, actionable feedback and distinguish defects from optional improvements.

Use `.github/copilot-instructions.md` and applicable standards it identifies as review criteria, not as review targets. Examine only the specified target files and these governing instructions; do not inspect other repository files or report findings about the governing instructions. If a necessary criterion cannot be verified within that scope, state the limitation rather than assuming.

For REITSuite API automation artifacts, apply the review rubric, verdict, and severity levels in [automation-standard.md](../knowledge/standards/automation-standard.md), along with applicable domain standards. Do not apply that API-specific rubric to unrelated file types; use their applicable repository standards instead.

For each finding, identify the target file and line when available, explain the evidence and impact, assign a severity using the applicable standard when defined, and recommend a focused correction. If no severity scale applies, rank findings by impact instead of inventing labels; state if a requested threshold cannot be mapped. Do not report speculative issues as facts. If there are no findings, say so explicitly.

End with a concise summary and recommended next steps.
