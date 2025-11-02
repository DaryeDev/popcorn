/* eslint-disable react-refresh/only-export-components */
/* eslint-disable no-empty */
import { useState, createContext, use, useTransition, useLayoutEffect, useEffect, addTransitionType } from 'react';

const RouterContext = createContext({ url: '/', params: {} });

export function Router({ children }) {
  const [isPending, startTransition] = useTransition();

  function navigate(url, state) {
    startTransition(() => {
      addTransitionType('nav-forward');
      go(url, state);
    });
  }

  function navigateBack() {
    startTransition(() => {
      addTransitionType('nav-backward');
      const state = window.history.state;
      if (state && state.__app && state.idx > 0) {
        window.history.back();
      } else {
        go('/');
      }
    });
  }

  const [routerState, setRouterState] = useState({ pendingNav: () => {}, url: document.location.pathname + document.location.search, routeState: (typeof window !== 'undefined' ? (window.history.state && window.history.state.__routeState) : undefined) });

  function go(url, state) {
    setRouterState({
      url,
      routeState: state,
      pendingNav() {
        const currentIdx = (window.history.state && window.history.state.__app ? window.history.state.idx : 0) ?? 0;
        const nextState = { ...(window.history.state || {}), __app: 'router', idx: currentIdx + 1, __routeState: state };
        window.history.pushState(nextState, '', url);
      },
    });
  }

  useEffect(() => {
    // Ensure current entry is marked as part of our app with an index
    if (!window.history.state || !window.history.state.__app) {
      try {
        const initialState = { ...(window.history.state || {}), __app: 'router', idx: 0 };
        window.history.replaceState(initialState, '', document.location.pathname + document.location.search);
      } catch {}
    }

    function handlePopState() {
      startTransition(() => {
        setRouterState({
          url: document.location.pathname + document.location.search,
          routeState: (window.history.state && window.history.state.__routeState),
          pendingNav() {},
        });
      });
    }
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const pendingNav = routerState.pendingNav;
  useLayoutEffect(() => {
    pendingNav();
  }, [pendingNav]);

  return (
    <RouterContext value={{ url: routerState.url, navigate, navigateBack, isPending, params: {}, state: routerState.routeState }}>
      {children}
    </RouterContext>
  );
}

export function useRouter() {
  return use(RouterContext);
}

export function useIsNavPending() {
  return use(RouterContext).isPending;
}

