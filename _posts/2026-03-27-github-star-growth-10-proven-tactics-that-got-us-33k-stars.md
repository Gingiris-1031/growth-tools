---
layout: post
title: "How to Get More GitHub Stars: 10 Tactics That Took AFFiNE to 33K (2026)"
date: 2026-03-27
canonical_url: https://tools.gingiris.com/blog/2026/03/27/github-star-growth-10-proven-tactics-that-got-us-33k-stars/
image: "https://tools.gingiris.com/assets/images/blog-github-stars.jpg"
description: "AFFiNE went from 0 to about 33,000 GitHub stars during my 18 months there. The 10 tactics that worked, sourced milestones, and a straight answer on Reddit vs Hacker News."
last_modified_at: 2026-12-11
faq:
  - q: "Reddit or Hacker News: which brings more GitHub stars?"
    a: "For AFFiNE, Reddit is the channel we can measure: at least 2,000 GitHub stars cumulative, mostly from r/selfhosted and r/PKM. We have no reliable star count for Hacker News, so we do not claim either one wins in general. Show HN gives one short, intense spike if the post reaches the front page; Reddit gives repeated exposure in niche subreddits where you are already an active member. Post both inside the same 48-hour launch window."
  - q: "How do you get GitHub stars fast?"
    a: "The fastest legitimate path: concentrate all your distribution channels — Reddit, Hacker News, Product Hunt, Twitter — into a 48-hour window. The velocity spike is what triggers GitHub Trending, and Trending compounds everything. AFFiNE hit 6,000 stars in week one by concentrating all channels simultaneously. Without that concentration, the same posts would have driven a fraction of the results."
  - q: "Do GitHub stars affect search ranking?"
    a: "GitHub stars influence GitHub's own search algorithm — more stars means higher ranking for relevant searches on github.com. They also serve as social proof that increases click-through rates when your repo appears in search results. Indirectly, the backlinks and media mentions that come from star growth do accumulate SEO value over time."
  - q: "What is a good number of GitHub stars?"
    a: "Context matters more than the raw number. 100 stars: people find it credible enough to try. 1,000 stars: legitimately popular in a niche. 5,000 stars: well-known in the developer community. 10,000+: significant project that attracts press and investors. For a new tool, reaching 100 in month one and 1,000 in month three is strong growth."
---

I want to be honest about the first tactic we tried: it didn't work.

In the early days of AFFiNE, we built it in private for six months, then clicked "make public" on a Tuesday morning and posted a quiet announcement on our personal social accounts. We got 47 stars in the first week. Which felt amazing — until we realized 38 of them were from people we already knew.

The 33,000 stars didn't come from doing one thing well. They came from finding 10 things that worked, doing them all at the same time, and then doing the whole thing again when the effect wore off. (It always wears off. The question is whether you've raised your baseline enough to launch from a higher floor.)

Here are the 10 tactics, in the order we figured them out.

## Key Stats

| Metric | Data |
|--------|------|
| Stars in week 1 | 6,000 |
| Stars in 43 days | 10,000 |
| GitHub Trending appearances | 28× in 2022 |
| Stars from Reddit (cumulative) | 2,000+ |
| Stars when I left (Apr 2024) | about 33,000 |

---


> 📌 **AFFiNE deep dives**:
> - [AFFiNE GitHub Stars Timeline: Day-by-Day](https://tools.gingiris.com/blog/2026/04/29/affine-github-stars-timeline-day-by-day/)
> - [How AFFiNE Hit GitHub Trending 28 Times](https://tools.gingiris.com/blog/2026/04/06/how-to-get-on-github-trending/)

## Reddit or Hacker News: Which Brings More GitHub Stars?

> **Direct answer:** For AFFiNE, Reddit is the channel we can actually measure: **at least 2,000 GitHub stars cumulative**, mostly from r/selfhosted and r/PKM. We never tracked a reliable star count for Hacker News, so we won't claim HN beat Reddit or the other way round. Use both, inside the same 48-hour window, because the combined spike is what gets a repo onto GitHub Trending.

| | Reddit | Hacker News (Show HN) |
|---|---|---|
| What AFFiNE can source | 2,000+ stars cumulative | No reliable star count |
| Shape of the traffic | Repeated, smaller waves across niche subreddits | One short spike if the post reaches the front page |
| What gets you removed | Posting as a stranger with a product link | A sign-up wall or a landing page with nothing to try ([Show HN rules](https://news.ycombinator.com/showhn.html)) |
| What earns stars | Being an active member first; writing like a peer, not a vendor | A working product, technical depth, and answering every comment yourself |
| Best fit | Self-hosted, productivity and niche-community tools | Developer tools people can run in minutes |

How to decide for your own launch:

- **Pick the subreddits where your users already hang out**, and earn karma there weeks before launch. A generic r/programming post rarely works.
- **Post Show HN only when someone can try the product in two minutes.** HN readers judge the repo and the README, not the pitch.
- **Measure it yourself.** Add a `?ref=reddit` / `?ref=hn` parameter to the links you post and compare star-history jumps against post times, using the free [GitHub Star Tracker](https://tools.gingiris.com/tools/github-star-tracker/).

---

## The Real Story: 6,000 Stars in 7 Days

When we launched AFFiNE in August 2022, we had one week of preparation time. These are the 10 tactics that drove 6,000 stars in the first week and 10,000 in 43 days.

They're ranked roughly by impact — the ones at the top of the list moved the needle most.

---

## 1. Concentrate Your Launch Window (48 Hours)

This is the single highest-leverage tactic. Not Reddit. Not HN. Not Product Hunt. All three, simultaneously, within 48 hours.

Here's why it matters: GitHub's Trending algorithm responds to velocity. A coordinated multi-channel push that drives 200+ stars in 24 hours will trigger Trending in your language category. Once you're on Trending, organic discovery does your marketing for you — thousands of developers browse Trending daily.

**What we did:** Day 1 was Reddit + Hacker News. Day 2 was Product Hunt + Twitter. The combined spike got us onto GitHub Trending, and AFFiNE appeared on Trending 28 times in 2022.

The counterfactual: if we'd spread those same posts across two weeks, we'd have driven maybe 20% of the stars with no Trending appearances.

---

## 2. English-Only, Overseas-First in Week One

The day before we launched, I told the team: don't post anything in Chinese for the first week. No WeChat Moments, no WeChat groups, nothing.

This wasn't modesty. It was about data integrity.

We were fundraising. Investors run scripts on GitHub data — they check velocity, geographic distribution, whether growth looks organic. If your first week of stars comes predominantly from one country, the read is: founders rallied their friends. Vanity metric.

We needed the data to be clean.

**Result:** First-week stars came from many countries rather than one, which held up in diligence. When we finally let the team post in Chinese on day eight, it layered on top of an already credible baseline.

---

## 3. Reddit: 2,000+ Stars, But Only With Community Credibility

Reddit was our biggest single distribution channel — at least 2,000 stars cumulative, mostly from r/selfhosted and r/PKM.

But Reddit doesn't work if you show up as a stranger with a product link. You get downvoted or banned.

**The approach:**
- Be an active community member before your launch — comment, help others, contribute
- Build karma to at least 80 before posting anything promotional (post cat photos on r/catpics if you need to; you can get 200 karma in a day)
- When you post, write like you're explaining something to a colleague, not pitching to a customer
- Search the subreddit first — if you can find similar posts that weren't removed, you've found a format that works

The open source audience on Reddit is much warmer to a genuine developer tool than to a product launch post.

---

## 4. README as Landing Page

Your README is the first thing developers see. If it doesn't answer "what is this, and why should I care?" in 10 seconds, you've lost them.

**AFFiNE README structure:**
- Hero GIF above the fold (showing the product in motion)
- One-sentence value proposition
- Three bullet points of key differentiators
- Quick start in five steps or fewer
- Links to live demo and Discord
- Star CTA: "⭐ If this is useful, a star helps others find it"

The star CTA sounds small. It's not. Developers who are already interested often won't star unless they're explicitly reminded it helps. The nudge converts.

---

## 5. GitHub Trending: The Flywheel, Not the Strategy

GitHub Trending is a multiplier, not a growth channel you can target directly. You can't just decide to be on Trending — you have to earn the velocity that triggers it.

Once you're there, the compounding is significant. Each Trending appearance gives you a slightly higher baseline of daily stars, from which the next spike can push you back onto Trending. This is how we appeared 28 times in 2022.

**Practical targets by category:**
- All Languages Trending: requires ~100+ stars/day sustained
- Language-specific Trending (TypeScript, Python): easier — 30–50 stars/day is often sufficient
- Time-period Trending (daily vs weekly): weekly is more achievable than daily, and persists longer

---

## 6. After 6,000 Stars: Stop Pushing, Start Listening

This is the tactic most growth guides skip.

After 6,000 stars, we made a deliberate change: we stopped all broadcast distribution and shifted entirely to 1v1 user conversations.

Every user who had exchanged five or more messages with us — in Discord, on GitHub, via email — got a calendar invite for a 30-minute call. No agenda except "tell us how you're using AFFiNE and what's broken."

Those conversations were worth more than any content we published. They told us which user segments were most engaged, what features actually mattered, and what the real blockers to adoption were. That insight shaped the next six months of product development.

**The lesson:** stars are a launchpad. After 1,000, the job is understanding *which* developers care, and *why*. That requires talking to them, not posting at them.

---

## 7. Awesome Lists: Slow Drip, Permanent

Awesome-* repositories are curated GitHub lists (awesome-python, awesome-react, awesome-selfhosted) with thousands of stars of their own. Getting added to the right ones gives you a permanent backlink and a steady stream of discovery traffic.

**Our approach:**
- Searched "awesome [our category]" to find relevant lists
- Read contribution guidelines before opening any PR
- Opened an issue before submitting a PR — signals respect for maintainers
- Started with smaller, niche lists before targeting high-traffic ones

Smaller, niche lists are easier to get into. Start there to build your track record before targeting the large, competitive lists.

---

## 8. Product Hunt for OSS: Modest but Repeatable

A Product Hunt launch brings fewer stars than Reddit or Trending, but you can repeat it.

AFFiNE shipped many releases over 18 months, and the major ones became their own Product Hunt launches. The compounding effect: each launch reaches a new audience that hasn't seen us before, and each badge ("Product of the Day") on our README increases conversion from cold visitors.

PH stars are also high-quality stars — they come from developers and early adopters who are actively looking for tools. The follow-rate and engagement from PH stars is higher than average.

---

## 9. Developer Blog Content: The Long-Term Compound

Technical blog posts compound over time in ways that launch spikes don't. A well-written "How we built X" post can drive stars for years.

**Content types that drove stars for AFFiNE:**
- Architecture decision posts ("Why we chose Y over Z")
- "Building in public" posts showing progress and obstacles
- Tutorial posts that teach a skill using AFFiNE as the tool

**Distribution for each post:**
- Reddit (the relevant subreddit, not r/programming for every post)
- Hacker News (the technical angle usually works on HN)
- Dev.to (builds a parallel audience)
- Newsletter curators (cold email works if the content is genuinely good)

The SEO from a cluster of these posts eventually starts generating stars on its own — people searching "how to build X" find your post, find the tool, star the repo.

---

## 10. Issue Response Time: The Trust Signal

This one is boring, which is why it matters. Developers check your open issues before deciding whether to use your project. What they're asking: is this abandoned?

An inbox full of unanswered issues from six months ago is the fastest way to lose a potential user.

**Our rule:** Acknowledge every issue within 24 hours, even if just to say "we're looking at this." Even a "this is on our roadmap" with a label keeps the project feeling alive.

The compound effect: well-maintained repos attract contributors, and contributors become your best advocates. They tell their friends, write blog posts, speak at conferences. This is how star growth eventually becomes self-sustaining.

---

## The Full Timeline

| Time | Stars |
|------|-------|
| 72 hours | 1,000 |
| 7 days | 6,000 |
| 43 days | 10,000 |
| Oct 2023 | 20,000+ |
| Late 2023 | about 30,000 |
| Month 18 (Apr 2024, when I left) | about 33,000 |

These are the milestones we can source. We don't have a reliable per-channel split for each period, so we don't show one. Full sources: [AFFiNE GitHub stars timeline]({{ "/blog/2026/04/29/affine-github-stars-timeline-day-by-day/" | relative_url }}).

---

## Key Takeaways

1. **Coordinate your channels** — 48-hour concentrated launch beats a week of scattered posts
2. **Protect your data integrity** — geographic distribution matters to investors; plan for it from day one
3. **Reddit requires community credibility** — earn it before you need it
4. **After 1,000 stars, talk to users** — distribution is a launchpad, not a strategy
5. **Consistency beats virality** — 28 Trending appearances came from sustained cadence, not luck

---

## Related Resources

- [AFFiNE GitHub Stars: The Full 0-to-33K Story](https://tools.gingiris.com/blog/2026/03/25/how-to-get-more-github-stars-the-definitive-guide-33k-stars-case-study/)
- [GitHub Stars Growth Playbook: 300+ Stars a Month](https://tools.gingiris.com/skills/github-star-growth/)
- [Open Source Launch Marketing Playbook](https://tools.gingiris.com/skills/open-source-marketing/)

---

## 📚 Related Reading

| Category | Article |
|----------|---------|
| 📖 | [How to Get More GitHub Stars](https://tools.gingiris.com/blog/2026/03/25/how-to-get-more-github-stars-the-definitive-guide-33k-stars-case-study/) |
| 📖 | [Developer Marketing 101](https://tools.gingiris.com/blog/2026/03/25/developer-marketing-101-how-to-grow-your-open-source-project/) |
| 📖 | [GitHub Stars History](https://tools.gingiris.com/blog/2026/03/30/github-stars-history-how-to-track-and-analyze-repository-growth/) |
| 📖 | [I Led AFFiNE from 0 to 33K Stars](https://tools.gingiris.com/blog/2026/03/07/i-led-affine-from-0-to-60k-github-stars-here-are-my-open-source-growth-playbooks/) |

*More tools → [Growth Tools Directory](https://tools.gingiris.com/)*

---

<!-- gingiris-cluster-v1 -->

### 📚 Read the full series

This article is part of the **[How to Get More GitHub Stars: The Definitive Guide](/blog/2026/03/25/how-to-get-more-github-stars-the-definitive-guide-33k-stars-case-study/)** series. Other guides in the cluster:

- [GitHub Star Growth Tactics](/blog/2026/03/25/how-to-get-more-github-stars-the-definitive-guide-33k-stars-case-study/)
- [GitHub README Best Practices](/blog/2026/04/02/github-readme-template-guide/)
- [Developer Community Directory](/blog/2026/04/07/developer-community-directory-where-to-find-your-first-1000-users/)

*Find all 90+ playbooks at [gingiris.tools](https://tools.gingiris.com).*
