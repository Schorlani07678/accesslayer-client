import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it, vi } from 'vitest';
import ScreenerPage from '@/pages/ScreenerPage';

vi.mock('@/hooks/useScreener', () => ({
	validateRules: () => new Map<string, string>(),
	useScreener: () => ({
		results: [
			{
				id: 'creator-1',
				title: 'Alice',
				priceStroops: 500_000,
				priceChange24h: 4.2,
				volume24h: 1_200,
				holderCount: 42,
				top10HolderShare: 55,
				createdAt: '2026-01-01T00:00:00.000Z',
				royaltyBps: 500,
			},
		],
		totalMatchCount: 1,
		isLoading: false,
		error: null,
		errors: new Map<string, string>(),
		hasErrors: false,
		page: 0,
		hasNextPage: false,
		hasPrevPage: false,
		nextPage: vi.fn(),
		prevPage: vi.fn(),
		sortDirection: 'desc',
		toggleSortDirection: vi.fn(),
		savedScreens: [],
		saveScreen: vi.fn(),
		deleteScreen: vi.fn(),
	}),
}));

describe('ScreenerPage', () => {
	it('renders the rule builder and matching results', () => {
		render(
			<MemoryRouter>
				<ScreenerPage />
			</MemoryRouter>
		);

		expect(
			screen.getByRole('heading', { name: /key screener/i })
		).toBeInTheDocument();
		expect(
			screen.getByRole('region', { name: /screener results/i })
		).toHaveTextContent('1 key match your rules');
		expect(screen.getByRole('link', { name: 'Alice' })).toHaveAttribute(
			'href',
			'/creator/creator-1'
		);
	});
});
