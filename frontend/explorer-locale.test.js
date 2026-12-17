// MAINT-06: unit tests for the day-divider formatter factory (no DOM, no host
// import). Run with: node --test explorer-locale.test.js
//
// The `xx` → `en` mapping is deliberately not asserted here: an unsupported tag
// handed straight to Intl falls back to the browser locale, which is exactly the
// environment-dependent behaviour the host `resolveDateLocale` prevents. That
// mapping belongs to the Core resolver's own test.
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'

import { DAY_FORMAT_OPTIONS, createDayFormatter, resolveDayLocale } from './explorer-locale.js'

// One fixed instant in LOCAL wall time keeps the assertions independent of when the suite runs and
// of the host's timezone: `new Date('2026-11-25T12:00:00Z')` is already 26 November at UTC+13/+14,
// where the German assertion would see Donnerstag. Local noon on 25 November stays 25 November in
// every zone the suite can run in.
const INSTANT = new Date(2026, 10, 25, 12, 0, 0)

describe('createDayFormatter', () => {
  it('renders the long day heading in German', () => {
    const rendered = createDayFormatter('de').format(INSTANT)
    assert.match(rendered, /Mittwoch/)
    assert.match(rendered, /November/)
  })

  it('renders the long day heading in Brazilian Portuguese', () => {
    const rendered = createDayFormatter('pt-br').format(INSTANT)
    assert.match(rendered, /novembro/)
  })

  it('renders the long day heading in English', () => {
    const rendered = createDayFormatter('en').format(INSTANT)
    assert.match(rendered, /November/)
  })

  it('coerces a falsy locale to en, so the browser default can never leak in', () => {
    const expected = createDayFormatter('en').format(INSTANT)
    assert.equal(createDayFormatter(undefined).format(INSTANT), expected)
    assert.equal(createDayFormatter('').format(INSTANT), expected)
  })

  it('keeps the approved long-date shape', () => {
    assert.deepEqual(DAY_FORMAT_OPTIONS, {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })
  })
})

describe('resolveDayLocale', () => {
  it('delegates to the host resolver when the host carries it', () => {
    const host = { resolveDateLocale: (language) => `resolved:${language}` }
    assert.equal(resolveDayLocale(host, 'de'), 'resolved:de')
  })

  it('falls back to en when the host predates the export, so the bundle still links', () => {
    assert.equal(resolveDayLocale({}, 'de'), 'en')
    assert.equal(resolveDayLocale(undefined, 'de'), 'en')
  })

  it('ignores a host property that is not callable', () => {
    assert.equal(resolveDayLocale({ resolveDateLocale: 'not-a-function' }, 'de'), 'en')
  })
})
