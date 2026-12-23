`dotstoline-site` フォルダ内で作業します。今後の安全な運用のため、ルート直下に `CLAUDE.md` を作成してください。

【CLAUDE.md に必ず含めるルール】
- 作業ディレクトリは `dotstoline-site` 内に限定すること
- 必ず `ai-draft` ブランチ上で作業し、`main` ブランチには絶対に直接コミット・pushしないこと
- 以下の重要ファイル・設定は、明示的な指示がない限り絶対に編集・削除・リネームしないこと：
  - `public/ads.txt`
  - `astro.config.*`
  - プライバシーポリシー、免責事項、お問い合わせページ関連ファイル
  - Google AdSenseやアナリティクスの計測タグ
- ファイル編集後は、必ずローカルで `npm run build` を実行してエラーが出ないことを確認してから `ai-draft` ブランチにコミット・pushすること

作成できたら、現在のブランチが `ai-draft` であることを確認したうえで `CLAUDE.md` をコミットして `origin/ai-draft` にpushしてください。
