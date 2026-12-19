import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter, Route, Routes } from 'react-router';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import CollectionDetailPage from '@/pages/CollectionDetailPage';

const mocks = vi.hoisted(() => ({
	useCollectionDetail: vi.fn(),
	followMutate: vi.fn(),
}));

vi.mock('@/hooks/useCollections', () => ({
	useCollectionDetail: mocks.useCollectionDetail,
	useFollowCollectionMutation: () => ({
		mutate: mocks.followMutate,
		isPending: false,
	}),
}));

vi.mock('@/hooks/useWallet', () => ({
	useWallet: () => ({ address: undefined }),
}));

vi.mock('@/utils/adminAccess', () => ({
	isAdminWallet: () => false,
}));

function renderPage() {
	return render(
		<HelmetProvider>
			<MemoryRouter initialEntries={['/collections/curated-picks']}>
				<Routes>
					<Route
						path="/collections/:slug"
						element={<CollectionDetailPage />}
					/>
				</Routes>
			</MemoryRouter>
		</HelmetProvider>
	);
}

describe('CollectionDetailPage', () => {
	beforeEach(() => {
		mocks.followMutate.mockReset();
		mocks.useCollectionDetail.mockReturnValue({
			data: {
				id: 'col-1',
				slug: 'curated-picks',
				title: 'Curated Picks',
				description: 'Editor handpicked keys',
				keyCount: 1,
				keys: [
					{
						keyId: 'GABCDEF1234567890',
						annotation: 'Great pick',
						order: 0,
					},
				],
			},
			isLoading: false,
			error: null,
		});
	});

	it('renders the collection keys and follows the collection', async () => {
		renderPage();

		expect(
			screen.getByRole('heading', { name: 'Curated Picks' })
		).toBeInTheDocument();
		expect(screen.getByText('Great pick')).toBeInTheDocument();

		await userEvent.click(screen.getByRole('button', { name: /follow/i }));
		expect(mocks.followMutate).toHaveBeenCalledWith('col-1');
	});
});
