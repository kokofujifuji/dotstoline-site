export const archiveYears = [2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019] as const;
export const archiveMonths = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const;

export function titleYearMonth(title: string) {
	const match = title.match(/(\d{4})年(\d{1,2})月/);
	if (!match) return null;
	const year = Number(match[1]);
	const month = Number(match[2]);
	if (month < 1 || month > 12) return null;
	return { year, month };
}

export function titleDay(title: string) {
	const match = title.match(/\d{4}年\d{1,2}月(\d{1,2})日/);
	return match ? Number(match[1]) : 0;
}

export function yearPath(year: number) {
	return `/archive/${year}/`;
}

export function monthPath(year: number, month: number) {
	return `/archive/${year}/${month}/`;
}
