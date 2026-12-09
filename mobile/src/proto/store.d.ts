export type Route = { n: string; p: any };
export type Nav = { push: (n: string, p: any) => void; replace: (n: string, p: any) => void; back: () => void; reset: (list: Route[]) => void };
/** Prototype state, business rules and per-screen view models (plain JS, see store.js). */
export declare class Store {
  state: any;
  cur: Route;
  nav: Nav;
  subscribe: (fn: () => void) => () => void;
  getVersion: () => number;
  setState(u: any, cb?: () => void): void;
  setRoute(n: string, p: any): void;
  start(): void;
  renderVals(route?: Route): any;
  [method: string]: any;
}
