---
layout: post
title: "GitHub Starsの増やし方：AFFiNEが0から33,000スターを獲得した実践ガイド"
date: 2026-04-07
lang: ja
canonical_url: https://tools.gingiris.com/blog/2026/04/07/github-stars-increase-guide-ja/
description: "AFFiNEのCOOがGitHub Stars 33,000件達成の実体験を公開。Trending 28回、実証済みの増やし方を日本語で解説。開発者必読。"
categories: [github, opensource, japanese]
tags: [GitHub, スター, オープンソース, AFFiNE]
hreflang_en: https://tools.gingiris.com/blog/2026/03/25/how-to-get-more-github-stars-the-definitive-guide-33k-stars-case-study/
hreflang_ko: https://tools.gingiris.com/blog/2026/04/07/github-stars-guide-ko/
last_modified_at: 2026-06-03
faq:
  - q: "GitHubで1,000スターを獲得するにはどのくらい時間がかかりますか？"
    a: "積極的にプロモーションすれば1〜3ヶ月が現実的です。AFFiNEはローンチ後72時間で1,000スターに到達しました。プロモーションなしの「待ち」戦略では6〜12ヶ月かかることが多いです。最速の道筋は、Product Hunt・Hacker News Show HN・Redditの3チャネルを同じ48時間以内に集中させること——分散させると初速が落ち、Trendingアルゴリズムに乗りません。"
  - q: "GitHubスターを購入するのは効果がありますか？"
    a: "やめてください。GitHubはフェイクスター検出システムを持っており、検出されればリポジトリBANのリスクがあります。さらに投資家やシリアスな開発者は、スター獲得の速度カーブと地域分布を確認するスクリプトを実行しています。1地域からの異常に高い比率や、コントリビューターゼロで急増したスターは即座に見抜かれ、信頼を完全に失います。実体験として、購入スターを使ったプロジェクトでファンドレイズが破談になった事例を複数知っています。"
  - q: "READMEを書き直すだけでスター獲得ペースは変わりますか？"
    a: "はい、明確に変わります。AFFiNEではREADMEを書き直しただけで、1日あたりのスター獲得ペースが3〜5件から20〜30件に跳ね上がりました。最も効いたのは「最初の3行でプロダクトの本質を説明する」「ヒーローGIFまたは動画を最上部に置く」「Star Historyチャートを埋め込む」の3点です。技術スペックから入るREADMEは、Trendingからの流入を逃します——訪問者は5秒以内に判断します。"
---
2022年8月、木曜日の深夜2時。私は上海のオフィスの床に座っていた——ラップトップを膝に乗せ、Slackをミュートにして、GitHubのスター数をリロードし続けていた。

AFFiNEのスター数は当時、約2,000件。「このまま埋もれていくのか」と本気で思っていた。（正直に言えば、あの頃は何をすれば良いか全く分かっていなかった。ただリロードしていた。）

それから3年半。AFFiNEは現在、**33,000スター以上**を持つオープンソースプロジェクトになった。GitHub Trendingに**28回**登場し、Product Huntで**30回以上**の#1を獲得した。

この記事では、私が実際に試し、効果があったGitHub Stars増やし方を全部話す。

---

## Key Stats：AFFiNEの成長数字

| 指標 | 数値 |
|------|------|
| GitHub Stars（現在） | 33,000 |
| GitHub Trending登場回数 | 28回 |
| Product Hunt #1獲得回数 | 30回以上 |
| 最速スター獲得（1日） | 2,500+ |
| 主要マイルストーン | 1K → 5K → 33K（2024年4月の退任時） |

---

## GitHubスターは「信頼のカウンター」だ

スターは単なる数字じゃない。それは「このプロジェクトは信頼できる」というシグナルだ。

開発者が新しいツールを探すとき、まずスター数を見る。100スターと10,000スターのプロジェクトでは、同じ機能でも受け取られ方が全く違う——これが現実だ。

スターを増やすことは「見栄え」じゃなく、**プロダクトの信頼性を構築する作業**だと考えるべきだ。

---

## 1. READMEはランディングページだと思え

GitHubのREADMEは、あなたのプロダクトのランディングページだ。多くの開発者がここを軽視しすぎている。

AFFiNEのREADMEを書き直したとき、スターの獲得ペースが**1日3〜5件から20〜30件**に跳ね上がった。変えたこと：

- **最初の3行でプロダクトの本質を説明**する（「Notionの代替」「ローカルファースト」「オープンソース」）
- バッジ（Stars、License、CI status）を目立つ位置に配置
- GIFまたは短い動画でプロダクトの動きを見せる
- 「Star History」チャートを埋め込む（[star-history.com](https://star-history.com)）

（当時のREADMEを今見ると、正直目を覆いたくなる。）

---

## 2. GitHub Trendingに載る仕組みを理解する

GitHub Trendingは「今日・今週・今月の急上昇リポジトリ」を表示するランキングだ。ここに載ると、**1日で数百〜数千スター**が入る可能性がある。

実体験からわかったこと：

- **短期間での急激なスター増加**が最も重要なシグナル
- 特定の言語フィルターで上位に入る方が全体より狙いやすい（TypeScriptはAll Languagesより競争が少ない）
- Trendingに一度載ると、それがさらなるスターを呼ぶ——**複利効果**がある

AFFiNEはTrendingに**28回**登場した。最初の登場は意図的ではなかった——Product Huntで1位を取った日の翌日だった。つまり、**異なるプラットフォームでの注目が連鎖する**。

---

## 3. 「発売日」戦略：スターを集中させる

スターを少しずつ積み上げるより、**特定の日に集中させる**方がTrendingに乗りやすい。

AFFiNEで効果があったローンチ戦略：

**Product Hunt発売日に合わせる**
Product Huntでバズると、「GitHubはどこ？」と必ず検索される。発売日当日、READMEの一番上にProduct Huntのバッジとリンクを貼ること。

**Hacker News「Show HN」を同日に投稿**
HNとPHを同日に動かすと、全く異なるオーディエンスが同時に流入する。33,000スターのマイルストーン付近で、私たちはこれを意図的に実行した。

**コミュニティへの事前告知**
Discord、Twitter/X、Reddit（r/programming、r/opensourceなど）に「明日ローンチします」と前日に告知する。当日の初速が全てを決める。

---

## 4. コミュニティがスターを呼ぶ

プロダクトを使っている人が「良かった」と感じたとき、その人たちがスターを付ける。これをシステマチックに設計している開発者は少ない。

私たちがやったこと：

- **onboardingフロー内**にGitHubスターのお願いを入れる
- IssueをクローズするときにスターへのリンクをMentionする
- PRをマージしたコントリビューターに感謝メッセージ＋スターの依頼
- メールニュースレターで定期的にマイルストーンを報告する

（「スターをお願いします」と言うのは恥ずかしい、と最初は思っていた。でも言わないと誰もしてくれない。これは事実だ。）

---

## 5. スターを「買う」罠に気をつけろ

「GitHub Stars 購入」で検索すると、怪しいサービスが大量に出てくる。

絶対にやってはいけない：

- GitHubはフェイクスターを検出してリポジトリをBANする
- 本物のコミュニティは「スターの質」を見る——急激な伸びの後にコントリビューターがいない、Issueがないは即バレる
- 信頼を失ったら取り戻せない

スターは、**プロダクトが本当に良いから増える**——それ以外の方法は長期的に全て無駄だ。

---

## まとめ：GitHub Stars増やし方の本質

| 戦略 | 優先度 | 効果の持続性 |
|------|--------|------------|
| READMEの最適化 | 最高 | 永続 |
| ローンチ日の集中戦略 | 高 | 短期+長期 |
| コミュニティ設計 | 高 | 長期 |
| Trending狙い | 中 | 短期 |
| クロスプラットフォーム連鎖 | 中 | 中期 |

戦略的に動くこと。それが全てだ。

---

*Iris（生姜）は、AFFiNE（GitHubスター33,000）の元COO。現在はGingirisで開源出海コンサルタントとして活動。*

---

<!-- gingiris-cluster-v1 -->

### 📚 Read the full series

This article is part of the **[How to Get More GitHub Stars: The Definitive Guide](/blog/2026/03/25/how-to-get-more-github-stars-the-definitive-guide-33k-stars-case-study/)** series. Other guides in the cluster:

- [GitHub Star Growth Tactics](/blog/2026/03/25/how-to-get-more-github-stars-the-definitive-guide-33k-stars-case-study/)
- [GitHub README Best Practices](/blog/2026/04/02/github-readme-template-guide/)
- [Developer Community Directory](/blog/2026/04/07/developer-community-directory-where-to-find-your-first-1000-users/)

*Find all 90+ playbooks at [gingiris.tools](https://tools.gingiris.com).*

