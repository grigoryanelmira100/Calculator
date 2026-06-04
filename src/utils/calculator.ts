import type { Operator } from '../types/type'

export function add(a: number, b: number): number {
  return a + b
}

export function subtract(a: number, b: number): number {
  return a - b
}

export function multiply(a: number, b: number): number {
  return a * b
}

export function divide(a: number, b: number): number {
  if (b === 0) return NaN
  return a / b
}

export function calculate(a: number, op: Operator, b: number): number {
  switch (op) {
    case '+':
      return add(a, b)
    case '-':
      return subtract(a, b)
    case '*':
      return multiply(a, b)
    case '/':
      return divide(a, b)
  }
}

export function toggleSign(value: number): number {
  return value * -1
}

export function formatResult(value: number): string {
  if (Number.isNaN(value) || !Number.isFinite(value)) return 'Error'
  const rounded = Math.round(value * 1e10) / 1e10
  return String(rounded)
}
