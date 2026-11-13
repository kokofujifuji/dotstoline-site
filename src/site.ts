export const site = {
	name: 'Dots to Line',
	title: 'Dots to Line｜過去の「点」から相場の「線」を読む金融市場史メディア',
	logo: 'DOTS TO LINE',
	logoCaption: 'FINANCIAL MARKET ARCHIVE',
	tagline: '過去の「点」から相場の「線」を読む金融市場史メディア',
	description:
		'株式市場・経済ニュース・投資の基礎を、初心者にも読みやすく整理する日本語メディアです。',
	contactFormUrl:
		'https://docs.google.com/forms/d/e/1FAIpQLSfVBFCx7REAUK-wTBgj35qze-B9oG9SQhtijSMsrtsClr_h8g/viewform?embedded=true',
};

export const categories = [
	{
		slug: 'weekly',
		label: '週間まとめ',
		description:
			'1週間のニュースを束ね、その週の株価と、その後の読み筋を一本の線として見る記事です。日々の市場史とは別のカテゴリです。',
	},
	{
		slug: 'broker',
		label: '口座・ツール',
		description:
			'暴落やインフレのときに動けるよう、ネット証券と分析ツールを公式情報にもとづいて比べる記事です。',
	},
	{
		slug: 'credit-card',
		label: 'クレジットカード',
		description:
			'年会費、ポイント還元、申し込み条件を、カード会社の公式情報にもとづいて比べる記事を置くカテゴリです。',
	},
] as const;

export const tags = [
	{
		slug: 'semiconductor-shock',
		label: '半導体ショック',
		description: '半導体株とSOX指数の急落、エヌビディアの調整を扱った市場史です。',
	},
	{
		slug: 'fed-cut',
		label: 'FRB利下げ',
		description: 'FRBの利下げ観測と、それを動かした指標や高官発言を扱った市場史です。',
	},
	{
		slug: 'usdjpy-154',
		label: '円安154円',
		description: 'ドル円が154円台に乗った日、または154円台を挟んで動いた日の市場史です。',
	},
	{
		slug: 'nikkei',
		label: '日経平均',
		description: '日経平均の急騰・急落や、5万円台の攻防を扱った市場史です。',
	},
	{
		slug: 'nasdaq',
		label: 'ナスダック',
		description: 'ナスダック総合指数の下落率と、その背景を扱った市場史です。',
	},
	{
		slug: 'nvidia',
		label: 'エヌビディア',
		description: 'エヌビディアの株価、輸出承認、空売り開示を扱った市場史です。',
	},
	{
		slug: 'palantir',
		label: 'パランティア',
		description: 'パランティアの決算と、好決算でも売られた日の市場史です。',
	},
	{
		slug: 'openai',
		label: 'OpenAI',
		description: 'OpenAIの大型契約と、その日の関連銘柄を扱った市場史です。',
	},
	{
		slug: 'smci',
		label: 'SMCI',
		description: 'スーパー・マイクロ・コンピューターの決算と急落を扱った市場史です。',
	},
	{
		slug: 'us-jobs',
		label: '米雇用統計',
		description: '米雇用や人員削減など、労働市場の数字を扱った市場史です。',
	},
	{
		slug: 'tesla',
		label: 'テスラ',
		description: 'テスラの株主総会と株価を扱った市場史です。',
	},
	{
		slug: 'real-wages',
		label: '実質賃金',
		description: '日本の実質賃金と、現金の購買力を扱った市場史です。',
	},
] as const;

export function categoryPath(slug: string) {
	return `/categories/${slug}/`;
}

export function tagPath(slug: string) {
	return `/tags/${slug}/`;
}

export function findTag(slug: string) {
	return tags.find((tag) => tag.slug === slug);
}

export function tagsFor(slugs: readonly string[] | undefined) {
	if (!slugs) return [];
	return slugs.flatMap((slug) => {
		const tag = findTag(slug);
		return tag ? [tag] : [];
	});
}

export function findCategory(label: string) {
	return categories.find((category) => category.label === label);
}

export const nav = [
	{ href: '/', label: 'ホーム' },
	{ href: '/posts/', label: '記事一覧' },
	{ href: '/usdjpy/', label: 'ドル円チャート' },
	{ href: '/about/', label: '運営者情報' },
	{ href: '/contact/', label: 'お問い合わせ' },
	{ href: '/privacy/', label: 'プライバシーポリシー' },
] as const;

export function formatDate(date: Date) {
	return date.toLocaleDateString('ja-JP', {
		timeZone: 'Asia/Tokyo',
		year: 'numeric',
		month: 'long',
		day: 'numeric',
	});
}

export function toSummaryItems(description: string) {
	const lines = description
		.split('\n')
		.map((line) => line.trim())
		.filter(Boolean);

	if (lines.length >= 2) {
		return lines.slice(0, 3);
	}

	return description
		.split('。')
		.map((part) => part.trim())
		.filter(Boolean)
		.slice(0, 3)
		.map((part) => (part.endsWith('。') ? part : `${part}。`));
}
