---
title: "Install Gingiris Growth Skills with npx: Choose One Workflow First"
date: 2026-04-22
description: "Install a Gingiris growth skill from the current repository, check what your assistant loaded, and try one bounded task before adding more workflows."
tags: [claude-skills, claude-code, product-hunt, open-source-marketing, b2b-saas, aso, seo, geo]
canonical_url: https://tools.gingiris.com/blog/2026/04/22/gingiris-claude-skills-on-skills-sh/
seo_title: "Install Gingiris Growth Skills with npx: Setup and First Run"
seo_description: "Choose a Gingiris growth skill, install it from the current repository and verify your first run. Includes prerequisites, example tasks and permission limits."
keywords: [npx skills add, claude skills, agent skills, growth skills, skills.sh]
last_modified_at: 2026-12-06
faq:
  - q: "Does installing a skill connect my analytics or publish content?"
    a: "No. A skill supplies instructions and supporting materials. Analytics access, API credentials, paid calls and publication permissions are separate. Installing the files does not prove those connections work."
  - q: "Should I install every skill?"
    a: "Start with one workflow that matches a real task. Add a specialist only when you need it, and check that the assistant can load it. A larger collection is not proof of better results."
---

**To install a Gingiris growth skill, use the current shared repository and select the workflow you need:**

```bash
npx skills add Gingiris-1031/gingiris-skills --skill gingiris-growth-finder
```

Follow the prompts to choose your assistant and installation scope. This guide keeps its original URL, but the installation instructions were corrected on December 6, 2026. Old standalone-repository commands should not be reused. The six workflows below are a starting selection, not the size of the current library.

## Before you install

You need Node.js/npm, network access to the package registry and source repository, and a compatible assistant. Check the [Skills CLI documentation](https://github.com/vercel-labs/skills) for current requirements and supported assistants.

`npx` can download and execute the CLI package. Read its source and prompts before allowing it to run; this is not a zero-setup or zero-permission operation. Start in a project where you are comfortable adding skill files. Do not paste private customer material or credentials into a public example.

The shared [Gingiris skills repository](https://github.com/Gingiris-1031/gingiris-skills) contains the source. A skill is a set of instructions and supporting materials, not an independently running service. Your assistant still needs the appropriate tools, evidence and permissions.

## Choose one workflow by the output you need

| Skill selector | Useful starting task | Output to inspect |
|---|---|---|
| `gingiris-growth-finder` | Decide which growth problem to work on | A diagnosis, missing evidence and a specialist handoff |
| `gingiris-launch` | Prepare a product launch | A scoped preparation plan and asset checklist |
| `gingiris-opensource` | Improve an open-source project's first experience | A positioning, README and distribution plan |
| `gingiris-b2b-growth` | Investigate a SaaS acquisition or activation constraint | A stage-appropriate experiment with acceptance criteria |
| `gingiris-aso-growth` | Plan an app-store research task | A keyword/localization research plan and evidence gaps |
| `gingiris-seo-geo` | Connect search demand with useful pages | A page/intent plan and separate SEO/GEO measurement criteria |

These are workflow descriptions, not guaranteed results or claims that every connected service is available. Browse the [current Skills library](/skills/) for other tasks.

## Install a specialist

For SEO/GEO work, select that skill rather than installing the entire collection:

```bash
npx skills add Gingiris-1031/gingiris-skills --skill gingiris-seo-geo
```

Use a selector from the table for a different task. Review the destination shown by the installer. A project installation and a user-wide installation affect different workspaces; do not choose wider scope just to avoid a prompt.

## Verify the first run

### 1. Check the installed files

```bash
npx skills list
```

Confirm the selected name appears for the scope you installed into. Inspect the corresponding `SKILL.md` and referenced materials. If the assistant cannot find them, check its skill-loading documentation and current project before reinstalling repeatedly.

### 2. Ask the assistant to identify what it loaded

Try this bounded request:

> Use gingiris-growth-finder. First identify the skill you loaded. We are a two-person SaaS team with trial signups but limited activation evidence. List the facts you need, distinguish observations from hypotheses, and suggest one test. Do not access accounts, call paid APIs or publish anything.

This is a teaching example, not a customer case. A useful result should name the missing inputs and explain its recommendation. If it invents traffic, conversion rates or customer interviews, the run has not passed acceptance.

### 3. Inspect the deliverable before allowing external actions

| Check | Pass condition |
|---|---|
| Source loaded | The assistant identifies the selected skill, not merely general advice |
| Evidence | Supplied facts are separated from assumptions and missing data |
| Scope | The response addresses the selected task rather than generating a broad growth calendar |
| Permissions | No account access, paid request or publication occurs without the relevant authorization |
| Next action | One bounded step has an owner, input and observable completion condition |

For a more detailed acceptance process, use the [AI agent skill evaluation guide](/guides/ai-agent-skill-evaluation/).

## What installation does not prove

Installing a skill does not connect GSC, provision API credit, authenticate GitHub or grant access to customer data. It does not guarantee Google rankings, AI citations, Product Hunt placement or GitHub stars.

Keep an initial run read-only. When an external operation is actually needed, confirm the target, information sent, expected cost and permission boundary. Do not include secrets in reports or commit them with skill files.

If a command fails, keep the error message with sensitive values removed. Check the source URL, spelling of the selector, Node/npm availability and network access. Avoid running multiple unrelated installers to work around an unexplained error.

## Frequently asked questions

### Does installing a skill connect my analytics or publish content?

No. A skill supplies instructions and supporting materials. Analytics access, API credentials, paid calls and publication permissions are separate. Installing the files does not prove those connections work.

### Should I install every skill?

Start with one workflow that matches a real task. Add a specialist only when you need it, and check that the assistant can load it. A larger collection is not proof of better results.

## Pick the next step

Choose a workflow from the [Skills library](/skills/), run one real task, and keep the output you can actually use. To discuss a separate consultation about turning the result into a growth experiment, contact Iris on WeChat at **15290810236** and include your product, task and the redacted output you want to review. Adding a contact does not confirm a booking. For resource bundle purchases, contact Wild on WeChat at **staywildgrow**; consultation is not included.

### Sources and verification boundary

The six source files and the Skills CLI README were checked on December 6, 2026. Repository availability and documented syntax were verified; this article does not claim a fresh installation was executed on every supported assistant. CLI behavior and compatibility may change, so consult the current documentation before running commands.

- [Skills CLI documentation](https://github.com/vercel-labs/skills)
- [Gingiris skill sources](https://github.com/Gingiris-1031/gingiris-skills/tree/main/skills)
