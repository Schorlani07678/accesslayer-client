import type { ReactElement } from 'react';
import { describe, expect, it } from 'vitest';
import AdminTwoFactorGuard from '@/components/admin/AdminTwoFactorGuard';
import RouteErrorBoundary from '@/components/common/RouteErrorBoundary';
import { routes } from '@/routes';
import BacktestPage from '@/pages/BacktestPage';
import CollectionDetailPage from '@/pages/CollectionDetailPage';
import CollectionsPage from '@/pages/CollectionsPage';
import CreatorEarningsPage from '@/pages/CreatorEarningsPage';
import FlaggedTradesPage from '@/pages/FlaggedTradesPage';
import MarketingPage from '@/pages/MarketingPage';
import ScreenerPage from '@/pages/ScreenerPage';
import WatchlistPage from '@/pages/WatchlistPage';

interface ChildRoute {
	path?: string;
	element?: ReactElement;
}

interface BoundaryProps {
	routeName?: string;
	children?: ReactElement;
}

interface GuardProps {
	children?: ReactElement;
}

function findRoute(path: string): ChildRoute {
	const layout = routes[0] as { children?: ChildRoute[] };
	const route = layout.children?.find(child => child.path === path);
	expect(route, `route ${path} should exist`).toBeDefined();
	return route as ChildRoute;
}

function unwrapBoundary(path: string): ReactElement {
	const route = findRoute(path);
	let element = route.element as ReactElement;
	if (element.type === AdminTwoFactorGuard) {
		const guardProps = element.props as GuardProps;
		element = guardProps.children as ReactElement;
	}
	return element;
}

describe('route registry for previously unreachable pages', () => {
	const expectedRoutes: Array<{
		path: string;
		page: unknown;
		routeName: string;
	}> = [
		{ path: '/about', page: MarketingPage, routeName: 'About' },
		{ path: '/watchlist', page: WatchlistPage, routeName: 'Watchlist' },
		{ path: '/screener', page: ScreenerPage, routeName: 'Key screener' },
		{
			path: '/tools/backtest',
			page: BacktestPage,
			routeName: 'Backtest simulator',
		},
		{ path: '/collections', page: CollectionsPage, routeName: 'Collections' },
		{
			path: '/collections/:slug',
			page: CollectionDetailPage,
			routeName: 'Collection detail',
		},
		{
			path: '/creator/earnings',
			page: CreatorEarningsPage,
			routeName: 'Creator earnings',
		},
		{
			path: '/creator/:id/earnings',
			page: CreatorEarningsPage,
			routeName: 'Creator earnings',
		},
		{
			path: '/admin/flagged-trades',
			page: FlaggedTradesPage,
			routeName: 'Flagged trades',
		},
	];

	it.each(expectedRoutes)(
		'routes $path through an error boundary',
		({ path, page, routeName }) => {
			const boundary = unwrapBoundary(path);

			expect(boundary.type).toBe(RouteErrorBoundary);
			const props = boundary.props as BoundaryProps;
			expect(props.routeName).toBe(routeName);
			expect(props.children?.type).toBe(page);
		}
	);

	it('keeps the admin flagged-trades route behind the 2FA guard', () => {
		const route = findRoute('/admin/flagged-trades');
		expect(route.element?.type).toBe(AdminTwoFactorGuard);
	});
});
