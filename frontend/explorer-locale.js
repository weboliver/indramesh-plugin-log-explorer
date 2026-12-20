// MAINT-06: the locale of the log-explorer's day-divider heading is resolved by
// the host (`resolveDateLocale` through `@indramesh/plugin-api`) and handed to
// this factory. Three facts make this the right seam:
//   * the plugin carries no copy of the BCP-47 check or the `supportedLocalesOf`
//     fallback — that resolution stays in the Core and has its own test;
//   * a falsy locale is coerced to `'en'`, so `Intl`'s browser default can never
//     leak in, not even when the host resolution is missing;
//   * the timezone is deliberately not touched here — the page keeps its
//     `new Date(entry.ts)` day comparison.
export const DAY_FORMAT_OPTIONS = {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
}

export function createDayFormatter(locale) {
  return new Intl.DateTimeFormat(locale || 'en', DAY_FORMAT_OPTIONS)
}

// Review 334 WR-01: `resolveDateLocale` is a 1.0.3 host export, and a NAMED
// import of an export an older host does not carry fails the whole registration
// module at link time (page, nav item and task actions all disappear). The page
// hands its imported host-API namespace in here instead: a host that carries
// the export resolves through it exactly as before, and an older host yields the
// deterministic 'en' fallback above — the heading language degrades, the plugin
// keeps loading.
export function resolveDayLocale(hostApi, language) {
  const hostResolve = hostApi && typeof hostApi.resolveDateLocale === 'function'
    ? hostApi.resolveDateLocale
    : null
  return hostResolve ? hostResolve(language) : 'en'
}
