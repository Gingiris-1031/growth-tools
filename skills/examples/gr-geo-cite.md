---
layout: skill-case
title: Separate sources, mentions and citations in repeatable AI-search observations
description: Exclude failures from valid-answer denominators while reporting them;
  separate sources, mentions and citations; preserve raw evidence and configuration.
lang: en
permalink: /skills/examples/gr-geo-cite/
canonical_url: https://tools.gingiris.com/skills/examples/gr-geo-cite/
bilingual_en: https://tools.gingiris.com/skills/examples/gr-geo-cite/
bilingual_zh: https://tools.gingiris.com/zh/skills/examples/gr-geo-cite/
directory: /skills/
other_language: /zh/skills/examples/gr-geo-cite/
readme: https://github.com/Gingiris-1031/gingiris-skills/blob/main/skills/gr-geo-cite/README.md
---

> All people, products, inputs and counts in this case are teaching reconstructions, not client results or completed live operations.

## Fictional observations

Q1: “Which workflow turns an existing article into one Chinese X post while keeping attribution?” Same interface, model and search settings, dated 2026-12-01. Repeated time points are not independent random samples.

| Run | Valid answer | Brand mention | Visible source list | Inline citation |
|---|---|---|---|---|
| R1 | Yes | Yes | Yes | No |
| R2 | Yes | No | Yes | Yes, using page title |
| R3 | Yes | No | No | No |
| R4 | Timeout | Unknown | Unknown | Unknown |

## Result

Four planned runs, three valid answers and one failure. Among valid answers: mentions 1/3, source-list inclusion 2/3, inline citations 1/3. R2 cites the page without naming the brand. R1 shows that mention and source inclusion are not inline citation. Do not add the metrics into one visibility score. Referral and installation data are unavailable.

## Page improvement card

For the single Skill page, add a direct answer, input format, complete single-post example, attribution rules, install command and limits. Keep related query variants on one useful page. Record the pre-edit version.

Retest Q1 with the same interface and settings, preserving raw answers and exact URLs. Freeze definitions before expanding the query set. Separate API from consumer UI and models from one another. A changed sample does not prove the edit caused a citation change.

## Acceptance

Every count maps to a run ID and answer/screenshot. Failed runs retain reasons. Citation URLs are checked. “Source list” means only the list actually visible in that interface, not access to hidden retrieval. No score or fixed FAQ count guarantees citation.

[Back to usage guide](https://github.com/Gingiris-1031/gingiris-skills/blob/main/skills/gr-geo-cite/README.md)
