---
layout: post
title: "GitHub Star Growth Benchmark: 138 Developer Tool Repos (2026)"
seo_title: "GitHub Star Growth Benchmark: 138 Developer Tool Repos (2026)"
seo_description: "A 138-repository benchmark of GitHub star growth: first-year concentration, time to 1,000 stars, second-year pace, sample method and downloadable data."
description: "What does GitHub star growth look like for developer tools? This benchmark covers 138 repositories, daily WatchEvents, launch concentration and time to 1,000 stars."
date: 2026-12-30
last_modified_at: 2026-12-30
tags: [github-stars, open-source-marketing, developer-tools, benchmark]
canonical_url: https://tools.gingiris.com/blog/2026/12/30/github-star-growth-benchmark-138-developer-tool-repos-2026/
image: "https://tools.gingiris.com/assets/images/github-star-growth-138.png"
faq:
  - q: "What repositories are in this GitHub star growth benchmark?"
    a: "The sample contains 138 public developer-tool repositories tagged developer-tools, devtools or cli, created from January 1, 2023 through June 30, 2025, and with more than 1,000 current stars when collected. It began with 227 GitHub search results and excluded 5 non-tools, 78 with event coverage outside the accepted range and 6 too new for the observation window."
  - q: "Does the 34.1% figure mean most stars arrived in one consecutive week?"
    a: "No. The 34.1% median is the share of first-year recorded stars on each repository’s seven highest-volume individual days; those days do not have to be consecutive. The median share in the first consecutive seven days after the first recorded star was 3.1%."
  - q: "How long did these repositories take to reach 1,000 stars?"
    a: "Among the 117 repositories that reached 1,000 recorded stars, the median was 160 days from the first recorded star day. Nine of the 138 reached the threshold within 7 days, and 25 did so within 30 days."
  - q: "Are GitHub WatchEvent counts the same as net new stars?"
    a: "No. This benchmark counts recorded WatchEvent rows in GH Archive and does not subtract later unstars. The median event coverage was 78.6% of the current GitHub star count, so threshold day counts are conservative and recorded totals can be incomplete."
  - q: "Can I use this benchmark to predict my repository’s launch?"
    a: "Use it as a comparison range, not a forecast. The sample includes only repositories that passed the topic, age, star-count and event-coverage screens. It does not identify which launch channel caused a repository’s stars or represent every new developer tool."
---

The median repo in this 138-project sample earned 34.1% of its first-year recorded stars during its best seven days. Nine of 138 reached 1,000 recorded stars within 7 days, and 25 did so within 30 days. Among the 117 that reached 1,000, median time was 160 days. In months 13–18, the median added 24.5 recorded stars per month. This is a benchmark, not a launch forecast.

![Median share of first-year recorded GitHub stars across 138 repos: first seven days 3.1%, seven busiest individual days 34.1%](/assets/images/github-star-growth-138.png)

<details markdown="1">
<summary>Embed the chart in a GitHub README</summary>

~~~markdown
[![Median share of first-year recorded GitHub stars across 138 repos: first seven days 3.1%, seven busiest individual days 34.1%](https://tools.gingiris.com/assets/images/github-star-growth-138.png)](https://tools.gingiris.com/blog/2026/12/30/github-star-growth-benchmark-138-developer-tool-repos-2026/)
~~~

</details>

## The sample and method

The starting set contained 227 GitHub search results for repositories tagged `developer-tools`, `devtools` or `cli`, created from 2023-01-01 through 2025-06-30, with more than 1,000 stars at collection time. The settled sample screened those down to 138:

| Screening step | Repositories |
|---|---:|
| Initial GitHub search results | 227 |
| Excluded: forks | 0 |
| Excluded: not developer tools (lists, tutorials or cookbook) | 5 |
| Excluded: GH Archive event coverage below 50.0% or above 130.0% of current stars | 78 |
| Excluded: fewer than 18 months from first recorded star to cutoff | 6 |
| **Included** | **138** |

The star-event source is [GH Archive](https://www.gharchive.org/), queried from ClickHouse's public `github_events` table. The event type was `WatchEvent`, with records through 2026-12-28. The benchmark treats the first recorded star day as a launch proxy; it is not necessarily the project's actual launch date.

The median event coverage was 78.6% of each repository's current GitHub star count. That makes recorded day counts conservative: some events are missing. The first-year share measures are ratios within the recorded events, so this overall undercount does not change those shares. Later unstars are not subtracted.

For `top7_share_y1`, “best seven days” means the seven individual calendar days with the most recorded events in the first 365 days; they need not be consecutive. `first_week_share_y1` is the first seven consecutive days after the first recorded star day.

## Results across the sample

Percentages are shares of recorded events. `n` is the number of repositories with a value for that metric.

| Metric | n | p25 | Median | p75 |
|---|---:|---:|---:|---:|
| Current stars at collection | 138 | 1,403 | 2,325 | 5,823 |
| Recorded stars in first 365 days | 138 | 834 | 1,287 | 2,857 |
| First 7 consecutive days as share of year 1 | 138 | 0.5% | 3.1% | 13.5% |
| First 30 days as share of year 1 | 138 | 4.9% | 16.9% | 47.2% |
| Highest single day as share of year 1 | 138 | 5.7% | 9.6% | 15.4% |
| Seven highest-volume days as share of year 1 | 138 | 23.3% | 34.1% | 46.3% |
| Days to 1,000 recorded stars | 117 | 44 | 160 | 343 |
| Days to 10,000 recorded stars | 18 | 130 | 219 | 375 |
| Median monthly recorded stars, months 13–18 | 138 | 8.5 | 24.5 | 63 |
| GH Archive event coverage of current stars | 138 | 66.3% | 78.6% | 91.5% |

Twenty-five repositories reached 1,000 recorded stars within 30 days, including 9 within the first 7 days. Eighteen repositories had a single day account for more than 20.0% of first-year recorded stars. These are counts from the same 138-repository sample, not separate cohorts.

## Ten examples from the CSV

The first five rows are the fastest observed paths to 1,000 recorded stars. The next five are the CSV rows closest to the sample median of 160 days. Values are copied from the per-repository CSV; the best-seven-days shares are shown as percentages rounded to one decimal place.

| Selection | Repository | Current stars | Days to 1,000 | Best 7 days' share of year 1 |
|---|---|---:|---:|---:|
| Fastest | [google-gemini/gemini-cli](https://github.com/google-gemini/gemini-cli) | 110,376 | 0 | 51.0% |
| Fastest | [daytonaio/daytona](https://github.com/daytonaio/daytona) | 71,036 | 1 | 25.8% |
| Fastest | [microsoft/inshellisense](https://github.com/microsoft/inshellisense) | 10,823 | 1 | 70.8% |
| Fastest | [ynqa/jnv](https://github.com/ynqa/jnv) | 6,150 | 1 | 62.3% |
| Fastest | [npiv/chatblade](https://github.com/npiv/chatblade) | 2,575 | 2 | 61.6% |
| Around median | [pezzolabs/pezzo](https://github.com/pezzolabs/pezzo) | 3,292 | 160 | 17.1% |
| Around median | [rio-labs/rio](https://github.com/rio-labs/rio) | 3,653 | 157 | 35.4% |
| Around median | [qpoint-io/qtap](https://github.com/qpoint-io/qtap) | 1,472 | 155 | 58.4% |
| Around median | [HelixDB/helix-db](https://github.com/HelixDB/helix-db) | 6,413 | 153 | 37.0% |
| Around median | [Pythagora-io/pythagora](https://github.com/Pythagora-io/pythagora) | 1,814 | 153 | 27.5% |

Days to 1,000 counts from each repository's first recorded star, so a repo that was private before launch can show 0–2 days.

<a href="/assets/data/github-star-growth-benchmark-2026.csv" download>Download the per-repository CSV (138 repositories)</a>. It contains the settled sample fields and measures used for this report. The collection and analysis scripts are not included.

## What the pattern means for a launch

Star activity is uneven. The seven busiest days in a repository's first year account for a 34.1% median share, while the median first consecutive week accounts for 3.1%. Plan a launch spike with a clear demo, a README that helps visitors start, and a place to answer questions; do not assume one launch week will sustain discovery. The [Product Hunt launch playbook](/playbooks/product-hunt-launch-guide/) and [seven ways to keep momentum after Product Hunt](/blog/2026/04/06/after-product-hunt-launch-7-ways-to-keep-momentum/) cover launch preparation and follow-through.

The median months 13–18 pace is 24.5 recorded stars per month. That slower second-year baseline is a reason to keep recurring channels: useful releases, community support, documentation, and repeated distribution. For a working project, the [Show HN checker](/tools/show-hn-checker/) helps review a submission; the [GitHub Star Tracker](/tools/github-star-tracker/) shows daily history; and the [GitHub README generator](/tools/github-readme-generator/) can help draft a starting structure. None of these tools guarantees stars.

## Limitations

- This is a screened sample of repositories with selected topics and more than 1,000 current stars, not a representative sample of every developer tool or an estimate of the odds for a new repository.
- First recorded star day is a proxy for launch. The archive may not contain every event; 78.6% is the median event-to-current-star coverage.
- `WatchEvent` rows are recorded events, not net stars. Unstars are not subtracted.
- The benchmark describes timing and concentration, not causes. It does not attribute any repository's growth to a particular launch, channel, person, or tactic.
- A repository can change names or ownership, and the sample's coverage screen can exclude projects whose event history is incomplete or inconsistent with current stars.

## FAQ

### What repositories are in this GitHub star growth benchmark?

The sample contains 138 public developer-tool repositories tagged developer-tools, devtools or cli, created from January 1, 2023 through June 30, 2025, and with more than 1,000 current stars when collected. It began with 227 GitHub search results and excluded 5 non-tools, 78 with event coverage outside the accepted range and 6 too new for the observation window.

### Does the 34.1% figure mean most stars arrived in one consecutive week?

No. The 34.1% median is the share of first-year recorded stars on each repository's seven highest-volume individual days; those days do not have to be consecutive. The median share in the first consecutive seven days after the first recorded star was 3.1%.

### How long did these repositories take to reach 1,000 stars?

Among the 117 repositories that reached 1,000 recorded stars, the median was 160 days from the first recorded star day. Nine of the 138 reached the threshold within 7 days, and 25 did so within 30 days.

### Are GitHub WatchEvent counts the same as net new stars?

No. This benchmark counts recorded WatchEvent rows in GH Archive and does not subtract later unstars. The median event coverage was 78.6% of the current GitHub star count, so threshold day counts are conservative and recorded totals can be incomplete.

### Can I use this benchmark to predict my repository's launch?

Use it as a comparison range, not a forecast. The sample includes only repositories that passed the topic, age, star-count and event-coverage screens. It does not identify which launch channel caused a repository's stars or represent every new developer tool.
