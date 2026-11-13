// @ts-check
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// 本番の公開URL。別URLで確認するときだけ SITE 環境変数で上書きする。
const site = process.env.SITE || 'https://dotstoline.net';

// https://astro.build/config
export default defineConfig({
	site,
	trailingSlash: 'always',
	integrations: [sitemap()],
	redirects: {
		'/securities-guide': '/posts/guide/broker-tools/',
		'/hotel-card-guide': '/posts/credit-card/hotel-cards/',
	},
});
