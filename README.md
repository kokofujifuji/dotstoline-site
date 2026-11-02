# 時事株価メディア

SEO・アフィリエイト運用を想定した日本語ブログの箱です。記事は `src/content/posts/` に Markdown を追加すると公開されます。

## ページ構成

| URL | 内容 |
| --- | --- |
| `/` | トップ（新着記事カード） |
| `/posts/` | 記事一覧 |
| `/posts/[slug]/` | 記事詳細 |
| `/about/` | 運営者情報 |
| `/privacy/` | プライバシーポリシー・免責事項 |

## 記事の追加

`src/content/posts/example.md` を作成します。

```md
---
title: 記事タイトル
description: 一覧とSEO用の要約（3行まとめにも使います）
pubDate: 2026-11-01
updatedDate: 2026-11-02
category: カテゴリー名
---

本文
```

任意でアフィリエイトCTAを出す場合:

```yaml
affiliate:
  href: https://example.com
  label: 公式サイトを見る
  microcopy: ボタン上の短い訴求文
```

## コマンド

| Command | Action |
| --- | --- |
| `npm run dev` | 開発サーバー（`http://localhost:4321/`） |
| `npm run build` | 本番ビルド |
| `npm run preview` | ビルド結果の確認 |
