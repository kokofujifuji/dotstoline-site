# Dots to Line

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
| `npm run deploy:pages` | ビルドして Cloudflare Pages へアップロード |

## Cloudflare Pages

静的サイトとして `dist/` を公開します。設定は `wrangler.jsonc` にあります。

| 項目 | 値 |
| --- | --- |
| プロジェクト名 | `jiji-kabuka-media` |
| ビルドコマンド | `npm run build` |
| 出力ディレクトリ | `dist` |
| Node.js | `22.23.4`（`.nvmrc`） |
| 公開URL | `https://dotstoline.net` |

初回だけ、自分の Mac で Cloudflare にログインしてからアップロードします。

```bash
npx wrangler login
npm run deploy:pages
```

公開URLは `https://dotstoline.net` です。`www.dotstoline.net` も同じサイトを表示します。別のURLでビルドするときだけ、環境変数 `SITE` で上書きします。

Git 連携で自動デプロイする場合は、GitHub または GitLab にリポジトリを置いてから、Cloudflare の Pages でそのリポジトリを接続します。ビルドコマンドと出力先は上の表と同じです。
