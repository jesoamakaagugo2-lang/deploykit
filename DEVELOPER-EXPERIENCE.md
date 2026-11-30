# Brimble Developer Experience Review

Jesoamaka Ivy Agugo | 30 November 2026 | Independent first-deployment case study

## Scope and evidence
This review covers a first static-site deployment using [DeployKit](https://deploykit.brimble.app) and its [GitHub repository](https://github.com/jesoamakaagugo2-lang/deploykit). It is a qualitative single-project assessment, not a benchmark or a comprehensive platform audit. Account setup, GitHub connection, deployment and ten functional checks were completed by the author. No deployment duration, error rate or comparative performance measurements were collected.

## Journey assessment
| Stage | Observed or reported outcome |
|---|---|
| Account setup | Google sign-in and a free-plan dashboard were available; a two-factor authentication reminder was visible. |
| Project discovery | The new-project screen offered Git repository import, static upload and other deployment options. |
| Repository integration | GitHub connection and repository selection were completed. |
| Deployment | A public brimble.app URL was obtained. |
| Validation | All ten application-level QA checks were reported as passed. |

## What worked well
The Git repository import option provided a recognizable starting point for a developer already familiar with GitHub. Multiple project creation options accommodated different starting points. The public URL made it possible to move directly from deployment to application-level testing. The visible security reminder also surfaced an important account-protection action.

## Opportunities to investigate
These are proposed enhancements or documentation topics, not confirmed missing features or defects.

| Priority | Proposal | Developer benefit | Suggested validation |
|---|---|---|---|
| High | Beginner static-site quickstart with a minimal repository and annotated configuration | Reduces uncertainty about entry files, build commands and output directories | First-deployment completion rate; time to first successful deployment |
| High | Contextual explanations for build and output settings, including when they can be omitted | Helps developers distinguish static sites from framework applications | Configuration-related support requests; usability testing |
| Medium | Post-deployment verification checklist linked from the success screen | Encourages testing beyond a successful deployment status | Checklist engagement; first-session verification completion |
| Medium | Troubleshooting content organized by symptom, such as build failure or 404 | Helps developers diagnose issues independently | Helpful-content ratings; repeat support contacts |

Before implementing any proposal, audit existing documentation and product behavior to avoid duplicating functionality. Validate with new developers rather than treating a single experience as representative.

## DevRel activation plan
Publish a GitHub-to-live quickstart, accompany it with a short demo or annotated screenshots, and create a troubleshooting article based on recurring questions. Collect feedback from developer channels, categorize it by journey stage and share recurring themes with product and engineering. Close the loop by communicating documented fixes and improvements.

## Conclusion
DeployKit demonstrates a completed static deployment and provides a concrete starting point for developer education. The next step is to validate onboarding hypotheses with a broader sample of developers and use evidence to prioritize content and product improvements.

Disclosure: AI assisted the drafting and application development. The author performed deployment and QA. No unobserved friction, measured outcomes or platform-wide claims are asserted.
