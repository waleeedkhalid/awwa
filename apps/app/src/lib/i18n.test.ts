import { expect, test } from 'bun:test';

import { parseDate, parseDuration, parseNumber } from './i18n';

test('parseNumber handles Arabic digits, empty and invalid', () => {
  expect(parseNumber('٥٫٥'.replace('٫', '.'))).toBe(5.5);
  expect(parseNumber('')).toBeNull();
  expect(parseNumber('abc')).toBeNaN();
  expect(parseNumber('-1')).toBeNaN();
});

test('parseDuration', () => {
  expect(parseDuration('٢٥:٣٠')).toBe(1530);
  expect(parseDuration('1:05:00')).toBe(3900);
  expect(parseDuration('')).toBeNull();
  expect(parseDuration('25')).toBeNaN();
  expect(parseDuration('0:00')).toBeNaN();
});

test('parseDate rejects impossible dates', () => {
  expect(parseDate('٢٠٢٦-١٢-١١')).toBe('2026-12-11');
  expect(parseDate('2026-02-30')).toBeNaN();
  expect(parseDate('')).toBeNull();
});
