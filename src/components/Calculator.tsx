import { useState } from 'react'
import { BUTTONS, DIGITS, OPERATORS, VARIANT_CLASSES } from '../constant/data.js'
import type { CalcKeyProps, Operator } from '../types/type'
import {
  calculate,
  formatResult,
  toggleSign,
} from '../utils/calculator'

const digitSet = new Set(DIGITS)
const operatorSet = new Set(OPERATORS)

function CalcKey({
  label,
  value,
  variant = 'default',
  className = '',
  onPress,
}: CalcKeyProps) {
  return (
    <button
      type="button"
      data-value={value}
      onClick={() => onPress(value)}
      className={[
        'flex h-14 items-center justify-center rounded-2xl text-xl transition-colors duration-150 hover:cursor-pointer',
        'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400',
        VARIANT_CLASSES[variant],
        className,
      ].join(' ')}
    >
      {label}
    </button>
  )
}

export default function Calculator() {
  const [display, setDisplay] = useState('0')
  const [expression, setExpression] = useState('')
  const [previousValue, setPreviousValue] = useState<number | null>(null)
  const [operator, setOperator] = useState<Operator | null>(null)
  const [resetOnNextDigit, setResetOnNextDigit] = useState(false)

  function resetAll() {
    setDisplay('0')
    setExpression('')
    setPreviousValue(null)
    setOperator(null)
    setResetOnNextDigit(false)
  }

  function appendDigit(value: string) {
    if (resetOnNextDigit) {
      setResetOnNextDigit(false)
      if (value === '.') {
        setDisplay('0.')
        return
      }
      setDisplay(value)
      return
    }

    setDisplay((current) => {
      if (value === '.') {
        if (current.includes('.')) return current
        return current === '0' ? '0.' : current + '.'
      }
      if (current === '0') return value
      return current + value
    })
  }

  function applyToggleSign() {
    const current = parseFloat(display)
    if (current === 0) return

    setDisplay(formatResult(toggleSign(current)))
    setResetOnNextDigit(false)
  }

  function applyOperator(nextOp: Operator) {
    const current = parseFloat(display)

    if (previousValue !== null && operator && !resetOnNextDigit) {
      const result = calculate(previousValue, operator, current)
      const formatted = formatResult(result)
      setDisplay(formatted)
      setPreviousValue(result)
      setExpression(`${formatted} ${nextOp}`)
    } else {
      setPreviousValue(current)
      setExpression(`${display} ${nextOp}`)
    }

    setOperator(nextOp)
    setResetOnNextDigit(true)
  }

  function applyEquals() {
    if (previousValue === null || operator === null) return

    const current = parseFloat(display)
    const result = calculate(previousValue, operator, current)
    const formatted = formatResult(result)

    setExpression(`${previousValue} ${operator} ${display} =`)
    setDisplay(formatted)
    setPreviousValue(null)
    setOperator(null)
    setResetOnNextDigit(true)
  }

  function handlePress(value: string) {
    if (value === 'clear') {
      resetAll()
      return
    }

    if (value === 'toggle-sign') {
      applyToggleSign()
      return
    }

    if (digitSet.has(value)) {
      appendDigit(value)
      return
    }

    if (operatorSet.has(value)) {
      applyOperator(value as Operator)
      return
    }

    if (value === '=') {
      applyEquals()
    }
  }

  return (
    <div className="flex min-h-svh items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-4">
      <div className="w-full max-w-[320px]">
        <div className="rounded-3xl border border-slate-700/50 bg-slate-800/40 p-5 shadow-2xl shadow-black/50 backdrop-blur-sm">
          <header className="mb-4 text-center">
            <h1 className="text-sm font-medium tracking-widest text-slate-500 uppercase">
              Calculator
            </h1>
          </header>

          <div
            id="display"
            className="mb-5 flex min-h-[88px] flex-col justify-end rounded-2xl bg-slate-950/60 px-4 py-3 text-right"
            aria-label="Calculator display"
          >
            <p
              id="expression"
              className="min-h-[1.25rem] truncate font-mono text-sm text-slate-500"
            >
              {expression || '\u00A0'}
            </p>
            <p
              id="result"
              className="truncate font-mono text-4xl font-light tracking-tight text-white"
            >
              {display}
            </p>
          </div>

          <div
            className="grid grid-cols-4 gap-2.5"
            role="group"
            aria-label="Calculator keypad"
          >
            {BUTTONS.map((btn) => (
              <CalcKey
                key={btn.value + btn.label}
                {...btn}
                onPress={handlePress}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
