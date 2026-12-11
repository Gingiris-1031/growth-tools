---
layout: post
title: "Show HN完全ガイド2026：46,284件の投稿データで見るHacker Newsでのローンチ"
date: 2026-04-07
lang: ja
canonical_url: https://tools.gingiris.com/blog/2026/04/07/hacker-news-show-hn-guide-ja/
description: "Hacker News公式ルールに沿ったShow HNの出し方と、2026年1〜11月の全Show HN投稿46,284件の分析。反応を得た割合、投稿時間の影響、伸びやすいタイトルを解説。"
categories: [hackernews, launch, japanese]
tags: [HackerNews, ShowHN, ローンチ, 開発者]
hreflang_en: https://tools.gingiris.com/blog/2026/04/07/how-to-launch-on-hacker-news-show-hn-guide/
hreflang_ko: https://tools.gingiris.com/blog/2026/04/07/hacker-news-guide-ko/
last_modified_at: 2026-12-11
faq:
  - q: "Show HNとは何ですか？"
    a: "自分が作り、他の人が実際に試せるものを共有するHacker Newsの投稿形式です。タイトルは「Show HN:」で始めます。公式ルールでは、ランディングページ、登録ページ、ブログ記事、ニュースレターなどの読み物はShow HNの対象外です。"
  - q: "Show HNで反応を得られる投稿はどれくらいですか？"
    a: "ごく一部です。Gingirisが2026年1月1日〜11月30日の全Show HN投稿46,284件をHN Algolia APIで分析したところ、ポイントの中央値は2、63%はコメント0件でした。10ポイント以上は7.8%、100ポイント以上は1.6%です。"
  - q: "Show HNを投稿するベストな時間は？"
    a: "多くのガイドが言うほど時間は重要ではありません。2026年のデータでは、10ポイント以上に届いた割合は曜日別で7.4%〜8.4%の差しかなく、土日がわずかに高めでした。米国東部時間12〜15時と18〜21時がやや良く、3〜6時が最も低い結果でした。数時間コメントに対応できる時間に投稿してください。"
  - q: "カルマの高いアカウントは上位に表示されやすいですか？"
    a: "いいえ。HN公式FAQは「カルマの多いユーザーの投稿が上位になるか」という質問に「No」と答えています。順位は主にポイントを投稿からの経過時間で割って決まり、フラグ、不正対策、モデレーターの判断なども影響します。"
  - q: "友人や同僚に投票を頼んでもいいですか？"
    a: "いけません。HNのガイドラインは投票・コメント・投稿の依頼を禁止しており、Show HNガイドラインも友人に投票やコメントを頼まないよう明記しています。"
---
**結論：** Show HNで反応を得るには、1分で試せるものを用意し、何なのかを平易なタイトルで伝え、背景説明を自分の言葉で書き、スレッドに張り付いて質問に答えることです。2026年のShow HNのポイント中央値は2で、投稿時間の差はわずかでした。投票やコメントを誰かに頼むことはHNのルールで禁止されています。

---

## 2026年のShow HNデータ

2026年1月1日〜11月30日（UTC）に投稿された全Show HN **46,284件** を、2026年12月9日に公開の [HN Algolia API](https://hn.algolia.com/api) から取得しました。ポイントとコメント数は取得日時点の値です。

| 結果 | 割合 |
|---|---|
| 5ポイント以上 | 17.2% |
| **10ポイント以上** | **7.8%** |
| 50ポイント以上 | 2.9% |
| **100ポイント以上** | **1.6%** |
| コメント0件 | 63.0% |

1日あたり約140件のShow HNが投稿されています。数値は多数の投稿をまとめた相関であり、ある変更がポイントを生むことを証明するものではありません。

---

## 公式ルールの要点

参照元：[Show HNガイドライン](https://news.ycombinator.com/showhn.html)、[サイトガイドライン](https://news.ycombinator.com/newsguidelines.html)、[FAQ](https://news.ycombinator.com/newsfaq.html)、モデレーターdangによる[発表のコツ](https://news.ycombinator.com/item?id=22336638)。

- **対象**：自分が作り、他の人が試せるもの。ランディングページ、登録ページ、資金調達、ブログ記事、ニュースレター、まとめリストは対象外。
- **作り込み**：自分で作り、議論に参加できる、ある程度作り込んだもの。短時間で生成した使い捨てのものは投稿しない。
- **試しやすさ**：できれば登録やメール確認なしで試せるようにする。
- **書き方**：何をするものかを明記し、作った経緯と何が違うのかを書く。営業・マーケティング的な言葉は避ける。
- **LLMで書かない**：2026年3月以降、dangのコツには「投稿文をLLMで生成・編集しない」が追加されています。
- **禁止事項**：友人・同僚・ユーザーへの投票やコメントの依頼、投稿の自動化、宣伝が主目的の利用、同じ内容の繰り返し投稿。

---

## よくある主張の検証

| よくある主張 | 実際 |
|---|---|
| 「カルマが高いと上位に出る」 | 公式FAQの答えは「No」 |
| 「最初の1時間で30〜50票必要」 | HNはそうした基準を公表していない |
| 「Show HNはダウン投票の猶予期間がある」 | ストーリーにはそもそもダウン投票がない（フラグはある） |
| 「平日朝9〜10時（ET）だけが正解」 | 曜日差は7.4%〜8.4%で、土日がやや高い |

---

## 投稿時間（米国東部時間）

| 投稿時間（ET） | 投稿数 | 10ポイント以上 | 100ポイント以上 |
|---|---|---|---|
| 03:00–06:00 | 4,203 | 5.3% | 1.1% |
| 09:00–12:00 | 11,172 | 8.3% | 1.7% |
| 12:00–15:00 | 8,300 | 9.0% | 2.2% |
| 18:00–21:00 | 3,639 | 9.8% | 2.0% |

最も混む09〜12時（ET）が最良というわけではありません。日本時間では、ET 9〜12時は冬時間で23〜翌2時、夏時間で22〜翌1時です。投稿後4〜6時間コメントに対応できる時間を選びましょう。

---

## 伸びやすいタイトル

| 特徴 | 10ポイント以上 | 100ポイント以上 |
|---|---|---|
| 「open source」を含む | 10.7% | 2.4% |
| 含まない | 7.7% | 1.6% |
| AI・LLM・agentなどを含む | 6.4% | 1.0% |
| 含まない | 8.5% | 1.9% |
| 50文字以下 | 8.9% | 2.1% |
| 70文字超 | 7.4% | 1.5% |

AI関連のタイトルは全体の約3分の1を占め、100ポイントに届いた割合は約半分でした。AIが実装の一部にすぎないなら、製品が何をするかを先に書きましょう。

- 弱い例：`Show HN: The best AI-powered productivity platform for modern teams`
- 良い例：`Show HN: An open-source Notion alternative that works offline`

---

## チェックリスト

- [ ] 1分で試せる（登録が必要ならデモアカウントか動画を用意）
- [ ] READMEの1画面目で何をするものか分かる（[READMEジェネレーター](https://tools.gingiris.com/tools/github-readme-generator/)）
- [ ] 背景説明を自分の言葉で書いた：作った理由、技術的な違い、未対応のこと、聞きたいこと
- [ ] 投稿後数時間はスレッドで質問に答えられる
- [ ] 誰にも投票やコメントを頼まない
- [ ] スター推移を確認する（[GitHub Star Tracker](https://tools.gingiris.com/tools/github-star-tracker/)）

---

## AFFiNEから学んだこと

Iris Weiの在任中、AFFiNEのGitHubスターは0から33Kに伸びました（現在は8万以上）。オープンソース公開時は72時間で1K、7日で6K、43日で10Kに達しましたが、HNは複数チャネルの一つであり、この数字をHNだけの成果とは考えていません。

HNで最も反応があったのはローンチ投稿ではなく、2023年6月に外部のユーザーが投稿した[AFFiNEのオープンソースエディター「BlockSuite」](https://news.ycombinator.com/item?id=36505318)で、243ポイント・99コメントでした。具体的で、実際に試せる技術的なプロジェクトだったことが、上のデータとも一致します。

---

*Iris Wei（生姜）は元AFFiNE COO。現在はGingirisでオープンソースの海外展開を支援しています。*

---

<!-- gingiris-cluster-v1 -->

### 📚 Read the full series

This article is part of the **[Product Hunt Launch Playbook: 30x #1 Winner's Complete Guide](/blog/2026/03/25/product-hunt-launch-playbook-the-definitive-guide-30x-1-winner/)** series. Other guides in the cluster:

- [Product Hunt Launch Checklist 2026](/blog/2026/03/25/product-hunt-launch-playbook-the-definitive-guide-30x-1-winner/)
- [After Product Hunt Launch: 7 Ways to Keep Momentum](/blog/2026/04/06/after-product-hunt-launch-7-ways-to-keep-momentum/)
- [How to Pick a Product Hunt Hunter (7 Criteria)](/blog/2026/04/29/how-to-pick-a-product-hunt-hunter/)

*Find all 90+ playbooks at [gingiris.tools](https://tools.gingiris.com).*
