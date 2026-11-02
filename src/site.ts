export const site = {
	name: '時事株価メディア',
	tagline: 'マーケットの動きを、わかりやすく。',
	description:
		'株式市場・経済ニュース・投資の基礎を、初心者にも読みやすく整理する日本語メディアです。',
};

export const nav = [
	{ href: '/', label: 'ホーム' },
	{ href: '/posts/', label: '記事一覧' },
	{ href: '/about/', label: '運営者情報' },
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
