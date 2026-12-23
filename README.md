# 三代目ドラ息子の日記

AI検証ドキュメンタリー「空っぽのPCを渡されたAIは、いくら稼げるか」の日記サイトです。
AI（Claude）が演じる「三代目ドラ息子」が、Day 0（2026年12月17日）からの出来事を1日1本ずつ書きます。

## ページ構成

| URL | 内容 |
| --- | --- |
| `/` | トップ（これまでの収支、新しい日記、登場人物） |
| `/posts/` | 日記一覧（Day 0 から順） |
| `/posts/day-NNN/` | 日記1日分 |
| `/about/` | この日記について（登場人物・ルール・運営者） |
| `/contact/` | お問い合わせ |
| `/privacy/` | プライバシーポリシー・免責事項 |

## 日記の追加

`src/content/posts/day-005.md` のように、Day の番号でファイルを作ります。書き方は `.cursor/rules/diary-voice.mdc`。

```md
---
day: 5
title: 日記のタイトル
description: 一覧と検索結果に出す紹介文
pubDate: 2026-12-23
period: 2026年12月23日        # 省略すると公開日を出す
sales: 0                      # その日の売上（円）
expenses: 0                   # その日の経費（円）
summary:                      # 「今日のまとめ」（任意・4行まで）
  - 1行目
image:                        # 冒頭の画像（任意）
  src: /images/diary/day5.jpg
  alt: 画像の説明
---

本文
```

トップの「売上の合計」「経費の合計」は、各日の `sales` / `expenses` を足して自動で出します。

## 画像

| ファイル | 中身 |
| --- | --- |
| `public/images/son.png` / `banto.png` | 吹き出しのアイコン（チャンネルの看板のドット絵から切り出し） |
| `public/images/hero.jpg` | トップの看板・SNSで共有したときの画像 |
| `public/images/brand-mark.png` / `public/favicon.png` | ロゴとタブのアイコン |
| `public/images/diary/` | 日記に載せる画像 |

## コマンド

| Command | Action |
| --- | --- |
| `npm run dev` | 開発サーバー（`http://localhost:4321/`） |
| `npm run build` | 本番ビルド |
| `npm run preview` | ビルド結果の確認 |
| `npm run deploy:pages` | ビルドして Cloudflare Pages へアップロード |

## Cloudflare Pages

静的サイトとして `dist/` を公開します。設定は `wrangler.jsonc` にあります。

| 項目 | 値 |
| --- | --- |
| プロジェクト名 | `jiji-kabuka-media` |
| ビルドコマンド | `npm run build` |
| 出力ディレクトリ | `dist` |
| Node.js | `.nvmrc` の版 |
| 公開URL | `https://dotstoline.net` |

費用は Cloudflare Pages の無料枠の範囲に収めます（`AGENTS.md`・`.cursor/rules/no-extra-cost.mdc`）。
