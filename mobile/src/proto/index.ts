import { useCallback, useMemo, useSyncExternalStore } from 'react';
import { useFocusEffect, useLocalSearchParams } from 'expo-router';
import { Store } from './store';

/** The one app-wide store. */
export const store = new Store();

/** Subscribe to the store and get the view model for one screen. */
export function useVals(n: string, p: Record<string, string> = {}) {
  useSyncExternalStore(store.subscribe, store.getVersion, store.getVersion);
  const key = JSON.stringify(p);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const route = useMemo(() => ({ n, p }), [n, key]);
  return store.renderVals(route);
}

/** For a screen: registers it as the current route when focused and returns its view model. */
export function useScreen(n: string) {
  const raw = useLocalSearchParams();
  const p: Record<string, string> = {};
  Object.keys(raw).forEach((k) => { const v = raw[k]; if (typeof v === 'string') p[k] = v; });
  const key = JSON.stringify(p);
  useFocusEffect(useCallback(() => { store.setRoute(n, JSON.parse(key)); }, [n, key]));
  return useVals(n, p);
}

/** Adapts DOM-style handlers from the view models to React Native inputs. */
export const onText = (h: (e: any) => void) => (t: string) => h({ target: { value: t } });
export const onEnter = (h: (e: any) => void) => () => h({ key: 'Enter' });
