import { test, expect } from 'vitest';
import { formatMoney, minorDigits, parseAmount, toInput, isCurrency } from '@/lib/money';
import { addMonths, isMonth, monthRange, pickMonth } from '@/lib/dates';

test('minor digits follow the currency', () => {
  expect(minorDigits('USD')).toBe(2);
  expect(minorDigits('JPY')).toBe(0);
  expect(minorDigits('IDR')).toBe(0);
});

test('parseAmount reads what people type, without floats', () => {
  expect(parseAmount('12.50', 'USD')).toBe(1250);
  expect(parseAmount('12,50', 'USD')).toBe(1250);
  expect(parseAmount('12.5', 'USD')).toBe(1250);
  expect(parseAmount('0.1', 'USD')).toBe(10);
  expect(parseAmount('1,234.56', 'USD')).toBe(123456);
  expect(parseAmount('1.234,56', 'USD')).toBe(123456);
  expect(parseAmount('$ 3', 'USD')).toBe(300);
  expect(parseAmount('1,234', 'USD')).toBe(123400); // three digits after a separator: thousands
  expect(parseAmount('Rp 12.000', 'IDR')).toBe(12000);
  expect(parseAmount('12,000', 'IDR')).toBe(12000);
  expect(parseAmount('500', 'JPY')).toBe(500);
  for (const bad of ['', '0', '0.00', 'abc', '-', null, undefined, '9999999999999999']) expect(parseAmount(bad, 'USD'), String(bad)).toBeNull();
});

test('toInput and formatMoney', () => {
  expect(toInput(1250, 'USD')).toBe('12.50');
  expect(toInput(5, 'USD')).toBe('0.05');
  expect(toInput(-1250, 'USD')).toBe('12.50');
  expect(toInput(12000, 'IDR')).toBe('12000');
  expect(formatMoney(1250, 'USD')).toBe('$12.50');
  expect(formatMoney(1200, 'USD')).toBe('$12');
  expect(formatMoney(-1250, 'USD', { sign: true })).toBe('-$12.50');
  expect(formatMoney(1250, 'USD', { sign: true })).toBe('+$12.50');
  expect(formatMoney(12000, 'IDR').replace(/\s/g, ' ')).toBe('Rp 12.000');
  // round trip for every offered currency
  for (const c of ['USD', 'EUR', 'IDR', 'JPY', 'KRW', 'INR']) expect(parseAmount(toInput(123456, c), c), c).toBe(123456);
  expect(isCurrency('IDR')).toBe(true);
  expect(isCurrency('XYZ')).toBe(false);
});

test('months', () => {
  expect(isMonth('2026-11')).toBe(true);
  expect(isMonth('2026-13')).toBe(false);
  expect(addMonths('2026-12', 1)).toBe('2027-01');
  expect(addMonths('2026-01', -1)).toBe('2025-12');
  expect(monthRange('2026-02')).toEqual(['2026-02-01', '2026-03-01']);
  expect(pickMonth('2026-05', 'UTC')).toBe('2026-05');
  expect(pickMonth('junk', 'UTC')).toMatch(/^\d{4}-\d{2}$/);
});
