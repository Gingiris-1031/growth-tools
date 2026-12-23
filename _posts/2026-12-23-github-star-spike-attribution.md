---
layout: post
title: "Which launch drove your GitHub star spike? An AFFiNE case study"
seo_title: "GitHub Star Spikes: How to Check Launch Attribution"
description: "AFFiNE recorded 1,086 star events on August 8. A third came before that day’s Hacker News post. Here’s how to check the timing for your own launch."
seo_description: "Compare GitHub star events before and after a launch with a reusable SQL query, four AFFiNE examples and a free attribution worksheet."
date: 2026-12-23 09:00:00 +0800
canonical_url: https://tools.gingiris.com/blog/2026/12/23/github-star-spike-attribution/
image: "https://tools.gingiris.com/assets/images/blog-github-stars.jpg"
tags: [github-stars, launch, attribution]
faq:
  - q: "Can GitHub tell me which post drove each star?"
    a: "A WatchEvent gives a time and repository. It does not identify the referring post. Use referral data and product activity to test a channel hypothesis."
  - q: "How should I measure stars after a release?"
    a: "Record the release time in UTC. Compare the 24 hours before and after it, flag other launches in either window and check referral visits and successful uses."
---

**Start with the exact time of the post.** On August 8, 2022, the public GitHub archive recorded 1,086 star events for AFFiNE. A [Hacker News post](https://news.ycombinator.com/item?id=32382685) linked to the repository at 05:47:44 UTC. By then, **362 events had already happened**. That post cannot explain the first third of the day's activity. The source of the remaining 724 is unknown.

<a href="/assets/downloads/github-launch-attribution.csv" download data-seo-cta="attribution_sheet" data-placement="star_spike_intro">Download the four-event worksheet (CSV)</a>. Keep the timestamps and source URLs as examples, then add a row for each release or post you want to check.

## How the team chose where to launch

In [赛博岛屿 Vol. 27, around 32:23](https://www.xiaoyuzhoufm.com/episode/6825c4f15ccf03732b0626e3), I described looking up when AppFlowy launched, setting Google's date range to that week and mapping roughly 40 places where it appeared. That was my research list. To repeat the exercise, save the original URL, the first visible date and what someone could actually try at each destination.

One decision made it easier to follow up. We pointed people from different communities to the GitHub README. In [出海相对论 #9, around 31:35–33:35](https://www.xiaoyuzhoufm.com/episode/64d4a09be490c5dee51060f2), I explained how I checked GitHub Insights each day to decide where to answer questions. An illustration or short demo in the README gave visitors a quick way to understand the project.

Two figures from those interviews need different labels. I recalled roughly 6,000 stars in the first week in [赛博岛屿 Vol. 14, around 43:33](https://www.xiaoyuzhoufm.com/episode/6703a38081cdab3a933cdfec). The [August 3–9 UTC archive query](/tools/github-star-tracker/#launch-week) returns 4,719 WatchEvents. It counts recorded events even if someone later unstarred the project. We cannot reconcile those totals from this archive alone. My [Reddit estimate of about 2,000 stars, around 46:49](https://www.xiaoyuzhoufm.com/episode/6774f7f51e823e72d366a543) covers activity across posts. It cannot be assigned to a specific day.

## What changed in the 24 hours after each event?

These are four public timestamps from launch week. Each row counts **all** recorded star events for `toeverything/AFFiNE` in two equal windows. The links show what went live. A Hacker News submission time tells us when a link was posted, not when readers saw it.

| Event (2022, UTC) | Previous 24h | Next 24h | Difference |
|---|---:|---:|---:|
| [Aug 4, 21:25:55 · HN → repository](https://news.ycombinator.com/item?id=32348489) | 521 | 686 | +165 |
| [Aug 5, 14:15:42 · GitHub release](https://github.com/toeverything/AFFiNE/releases/tag/v0.0.1-alpha.0.3.4) | 794 | 521 | −273 |
| [Aug 7, 01:10:51 · HN → website](https://news.ycombinator.com/item?id=32372964) | 540 | 881 | +341 |
| [Aug 8, 05:47:44 · HN → repository](https://news.ycombinator.com/item?id=32382685) | 979 | 920 | −59 |

The August 5 release falls inside the first post's follow-up window. Some stars appear in both rows, so adding those differences would double-count activity. The August 7 post pointed to the website. To investigate its +341, I would first look for HN referrals to that site, then clicks from the site to GitHub. Without those records the result stays unassigned.

## Reproduce the comparison

Run the following in the [ClickHouse playground](https://play.clickhouse.com/). Replace the repository and the UTC timestamps. Expand the date filter to cover at least 24 hours on both sides of every event. At the exact timestamp the event belongs to the second window. Inspect archive coverage before treating an empty window as zero.

```sql
SELECT t,
       countIf(created_at >= t - INTERVAL 24 HOUR AND created_at < t) AS before_24h,
       countIf(created_at >= t AND created_at < t + INTERVAL 24 HOUR) AS after_24h
FROM (
    SELECT created_at
    FROM github_events
    WHERE repo_name = 'toeverything/AFFiNE'
      AND event_type = 'WatchEvent'
      AND toDate(created_at, 'UTC') BETWEEN '2022-08-03' AND '2022-08-09'
    UNION ALL
    SELECT NULL AS created_at  -- Keep every launch even when the repository has no events.
)
ARRAY JOIN [
    toDateTime('2022-08-04 21:25:55', 'UTC'),
    toDateTime('2022-08-05 14:15:42', 'UTC'),
    toDateTime('2022-08-07 01:10:51', 'UTC'),
    toDateTime('2022-08-08 05:47:44', 'UTC')
] AS t
GROUP BY t ORDER BY t
```

To check the opening example, use this separate day-level query.

```sql
SELECT countIf(created_at < toDateTime('2022-08-08 05:47:44','UTC')) AS earlier,
       count() AS whole_day
FROM github_events
WHERE repo_name = 'toeverything/AFFiNE' AND event_type = 'WatchEvent'
  AND toDate(created_at, 'UTC') = '2022-08-08'
```

Checked December 22, 2026. [GitHub's WatchEvent documentation](https://docs.github.com/en/rest/using-the-rest-api/github-event-types#watchevent) explains what the event represents. The live tracker samples current stargazers. Use the archive for these historical counts.

## Which channel should get your next hour?

- **More stars, no referral evidence.** Record the timing and leave the source open. Check whether a release or another post overlapped.
- **Referral visits, few successful uses.** Try the installation path from a clean environment. Fix the first failed step before sending more people there.
- **Referrals and completed tasks.** Return to the thread, answer unresolved questions and measure whether those users come back. Keep the same time window when comparing the next launch.

<a href="/tools/github-star-tracker/?via=star_spike#stRepo" data-seo-cta="star_tracker" data-placement="attribution_result">Check your repository and compare it with a peer</a>. For the longer historical series, see [AFFiNE's launch milestones](/blog/2026/04/29/affine-github-stars-timeline-day-by-day/).
