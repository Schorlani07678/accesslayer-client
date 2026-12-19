import { render, screen } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router';
import { describe, expect, it, vi } from 'vitest';
import CollectionsPage from '@/pages/CollectionsPage';

const mocks = vi.hoisted(() => ({
	useCollections: vi.fn(),
}));

vi.mock('@/hooks/useCollections', () => ({
	useCollections: mocks.useCollections,
}));

describe('CollectionsPage', () => {
	it('renders collection cards linked to their detail routes', () => {
		mocks.useCollections.mockReturnValue({
			data: [
				{
					id: 'col-1',
					slug: 'curated-picks',
					title: 'Curated Picks',
					description: 'Editor handpicked keys',
					keyCount: 2,
				},
			],
			isLoading: false,
			error: null,
		});

		render(
			<HelmetProvider>
				<MemoryRouter>
					<CollectionsPage />
				</MemoryRouter>
			</HelmetProvider>
		);

		expect(
			screen.getByRole('heading', { name: /collections/i })
		).toBeInTheDocument();
		const link = screen.getByRole('link', { name: /curated picks/i });
		expect(link).toHaveAttribute('href', '/collections/curated-picks');
		expect(screen.getByText('2 keys')).toBeInTheDocument();
	});
});
