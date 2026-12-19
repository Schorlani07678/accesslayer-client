import { render, screen } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { describe, expect, it, vi } from 'vitest';
import BacktestPage from '@/pages/BacktestPage';

vi.mock('@/hooks/useBacktest', () => ({
	useHistoricalPrices: () => ({ data: [] }),
	useXlmPrices: () => ({ data: [] }),
	useKeyCreatedDate: () => ({ data: null }),
	useBacktestComputation: () => ({
		returns: 0.25,
		maxDrawdown: 0.1,
		quantity: 2,
		holdingDays: 30,
		xlmReturn: 0.05,
	}),
}));

describe('BacktestPage', () => {
	it('renders the simulator form and computed result', () => {
		render(
			<HelmetProvider>
				<BacktestPage />
			</HelmetProvider>
		);

		expect(
			screen.getByRole('heading', { name: /backtest simulator/i })
		).toBeInTheDocument();
		expect(screen.getByText('25.00%')).toBeInTheDocument();
		expect(
			screen.getByText(/past performance disclaimer/i)
		).toBeInTheDocument();
	});
});
