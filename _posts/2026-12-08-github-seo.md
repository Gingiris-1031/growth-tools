---
layout: post
title: "GitHub SEO (2026): How to Make Your Repository Rank in Google and GitHub Search"
seo_title: "GitHub SEO: Rank Your Repo in Google and GitHub Search (2026)"
seo_description: "GitHub SEO checklist for open-source maintainers: repo name, About description, topics, README structure and social preview, based on GitHub's docs and the AFFiNE 0 to 33K stars playbook."
description: "A practical GitHub SEO checklist: what Google shows for a repository, which fields GitHub search reads, and the README and topic changes that get a repo found."
date: 2026-12-08
tags: [github, open-source-marketing, seo, github-stars, readme]
canonical_url: https://tools.gingiris.com/blog/2026/12/08/github-seo/
image: "https://tools.gingiris.com/assets/images/blog-startup-launch.jpg"
gumroad_url: "https://gingiris.gumroad.com/l/vhmkew"
gumroad_title: "Open-Source Project Integrated Marketing Action Manual"
gumroad_desc: "The open-source marketing manual behind AFFiNE's growth: positioning, README, launch channels and community, step by step."
faq:
  - q: "What is GitHub SEO?"
    a: "GitHub SEO means making a repository easy to find in two places: Google, which shows repository pages with a title built from the owner, repository name and About description, and GitHub's own search, which matches the repository name, description and topics by default and the README when you search with in:readme."
  - q: "Does Google index GitHub repositories?"
    a: "Yes. Public repository pages appear in Google results, usually with the title format owner/repo: About description. That makes the repository name and the first words of the About description the most important text for Google."
  - q: "How many topics can a GitHub repository have?"
    a: "GitHub allows up to 20 topics per repository. Topic names use lowercase letters, numbers and hyphens, and are 50 characters or less."
  - q: "Does the README affect GitHub search?"
    a: "Default repository search matches the name, description and topics. GitHub searches README content when the query uses the in:readme qualifier. Google also reads the README because it is rendered on the repository page. Content beyond 500 KiB is truncated when the README is viewed on GitHub."
  - q: "What size should a GitHub social preview image be?"
    a: "GitHub recommends at least 640 by 320 pixels and 1280 by 640 pixels for best display. The file should be a PNG, JPG or GIF under 1 MB."
---

**Short answer:** GitHub SEO is about two search engines. **Google** shows your repository as `owner/repo: About description`, so the repo name and the first words of the About line decide whether you rank and get clicked. **GitHub search** matches the name, description and topics by default, and the README only with `in:readme`. Get those four fields right first; then make the README answer the searcher's question in the first screen.

This checklist comes from GitHub's official documentation and from growing [AFFiNE from 0 to 33,000 GitHub stars](https://tools.gingiris.com/blog/2026/03/25/how-to-get-more-github-stars-the-definitive-guide-33k-stars-case-study/) during my time as COO.

---

## TL;DR

- **Repo name:** use the words people search for (`markdown-editor`, not only a brand word), when the name is still yours to choose.
- **About description:** start with the category and the outcome; Google uses it in the result title.
- **Topics:** up to 20, lowercase with hyphens; use the exact terms developers search.
- **README:** first screen = what it is, who it is for, one install command, one screenshot.
- **Social preview:** 1280×640 image so shared links get clicked.
- **Links:** a website, docs and posts that link to the repo help Google find and trust it.

---

## How Google shows a GitHub repository

Search Google for almost any developer tool and look at the GitHub results. The title is built from the owner, the repository name and the About description, for example `owner/seo-toolkit: AI-powered SEO audits for ...`. Three consequences:

1. **The About description is your meta title and description.** Put the category keyword in the first 60 characters.
2. **The repository name carries ranking weight.** A brand-only name (`affine`) needs the description to carry the keyword (`open-source Notion and Miro alternative`).
3. **The README is the page body.** Google reads the rendered README, so headings and the first paragraph should use the words a searcher would.

## How GitHub search finds repositories

From GitHub's documentation on [searching for repositories](https://docs.github.com/en/search-github/searching-on-github/searching-for-repositories):

- A plain repository search matches the **name, description and topics**.
- `in:readme` searches README content; besides `in:readme`, repository content is not searched in repository search.
- Results can be sorted by relevance (default), stars, forks or recently updated, so stars and recent activity matter once you match.

That makes the About description and topics the highest-leverage fields on GitHub itself.

## GitHub SEO checklist

| Field | What to do | Rule from GitHub docs |
|---|---|---|
| Repository name | Include the category word if you can (`x-readme-generator`) | — |
| About description | Category + outcome + audience in one sentence | Searched by default; used in Google's title |
| Website field | Link your docs or landing page | — |
| Topics | 10–20 exact search terms (`markdown-editor`, `local-first`) | Max 20; lowercase, numbers, hyphens; ≤50 characters |
| README first screen | One-line pitch, install command, screenshot or GIF | Shown from `.github/`, root, then `docs/`; truncated after 500 KiB |
| Social preview | Branded 1280×640 image | PNG/JPG/GIF under 1 MB; at least 640×320 |
| Releases and activity | Ship tagged releases, close issues | Recently updated is a sort option |

Use the [free README generator](https://tools.gingiris.com/tools/github-readme-generator/) to draft a README with these sections, then edit it by hand.

## README structure that ranks and converts

A README is both a landing page and an SEO page. The structure we used at AFFiNE and recommend in our [README best practices checklist](https://tools.gingiris.com/blog/2026/03/29/github-readme-best-practices-how-to-write-a-readme-that-gets-stars/):

1. **H1 + one-line pitch** with the category word ("open-source knowledge base", not just a slogan).
2. **Visual proof**: screenshot or GIF above the fold.
3. **Quick start**: one copy-paste command.
4. **Features as user outcomes**, each starting with the pain it removes.
5. **Comparison** ("X vs Notion"): these sections match comparison searches.
6. **Community and contributing** links.

For copy-paste examples, see the [GitHub README template guide](https://tools.gingiris.com/blog/2026/04/02/github-readme-template-guide/).

## Off-GitHub signals

Google ranks a repository page like any other page, so links and mentions matter:

- **Your website and docs** should link to the repository with descriptive anchor text.
- **Launch posts** (Product Hunt, Hacker News, DEV) create genuine links and stars at the same time; see the [Show HN guide](https://tools.gingiris.com/blog/2026/04/07/how-to-launch-on-hacker-news-show-hn-guide/).
- **Awesome lists**: submit only where your project genuinely fits, one by one, following each list's contribution rules.

Never buy stars or links. GitHub's Acceptable Use Policies prohibit inauthentic activity such as fake accounts and bought stars, and Google's spam policies cover link schemes.

## What this looked like in real launches

Two open-source launches I advised show the same pattern in their live READMEs:

- **[InsForge](https://github.com/InsForge/InsForge)** (13.4K stars on Dec 8, 2026): the first line under the logo names the category and outcome, "The all-in-one, open-source backend platform for agentic coding". A demo video sits right under the first heading, and one line asks visitors to star the repo. At launch it reached GitHub Trending and #1 Product of the Day on Product Hunt.
- **[Hypit](https://github.com/hypit-ai/hypit)** (32.8K stars on Dec 8, 2026): the README opens with "Clone any viral video with AI agents", followed by Demo and Quickstart links in the first screen. It had 5,181 stars one day after its Sep 15, 2026 launch and 19,901 by day 22, according to archived GitHub pages.

In both cases the README did the job of a landing page: a visitor from Google or GitHub search could tell what the project does and try it without scrolling.

## Common mistakes

- An About line that is only a slogan ("Build the future") with no category word.
- No topics, or topics that nobody searches (`my-project`).
- A README that opens with badges and a logo, with no description for several screens.
- Docs and website hosted elsewhere without linking back to the repo.
- Duplicate copies of the project (forks or mirrors) that compete with the main repo in Google.

## FAQ

**What is GitHub SEO?** Making a repository easy to find in Google, which shows `owner/repo: About description`, and in GitHub search, which matches the name, description and topics by default and the README with `in:readme`.

**Does Google index GitHub repositories?** Yes. Public repository pages appear in Google, usually titled `owner/repo: About description`.

**How many topics can a GitHub repository have?** Up to 20, using lowercase letters, numbers and hyphens, 50 characters or less each.

**Does the README affect GitHub search?** Only with the `in:readme` qualifier; default repository search uses the name, description and topics. Google reads the rendered README. Content beyond 500 KiB is truncated on GitHub.

**What size should a GitHub social preview image be?** At least 640×320, ideally 1280×640; PNG, JPG or GIF under 1 MB.

## Related reading

- [How to Get GitHub Stars: AFFiNE 0→33K Playbook](https://tools.gingiris.com/blog/2026/03/25/how-to-get-more-github-stars-the-definitive-guide-33k-stars-case-study/)
- [GitHub README Best Practices: 8-Point Checklist](https://tools.gingiris.com/blog/2026/03/29/github-readme-best-practices-how-to-write-a-readme-that-gets-stars/)
- [Open Source Marketing: The Complete 2026 Guide](https://tools.gingiris.com/blog/2026/04/03/open-source-marketing-the-complete-guide/)
- [GitHub Star Growth skill](https://tools.gingiris.com/skills/github-star-growth/)
