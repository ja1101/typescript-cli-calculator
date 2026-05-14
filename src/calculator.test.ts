import { describe, it, expect } from 'vitest';
import { calculate } from './calculator.ts';

describe('Calculator Tests', () => {

  it('should add two numbers', () => {
    expect(calculate(2, 3, '+')).toBe(5);
    expect(calculate(-2, -3, '+')).toBe(-5);
    expect(calculate(0, 5, '+')).toBe(5);
  });

  it('should subtract two numbers', () => {
    expect(calculate(5, 3, '-')).toBe(2);
    expect(calculate(0, 3, '-')).toBe(-3);
    expect(calculate(3, 0, '-')).toBe(3);
  });

  it('should multiply two numbers', () => {
    expect(calculate(2, 3, '*')).toBe(6);
    expect(calculate(-2, 3, '*')).toBe(-6);
    expect(calculate(0, 3, '*')).toBe(0);
  });

  it('should divide two numbers', () => {
    expect(calculate(6, 3, '/')).toBe(2);
    expect(calculate(-6, 3, '/')).toBe(-2);
    expect(calculate(6, 1, '/')).toBe(6);
  });

});