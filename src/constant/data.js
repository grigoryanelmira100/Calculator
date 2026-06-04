/** @type {import('../types/type').CalcButton[]} */
export const BUTTONS = [
  { label: 'AC', value: 'clear', variant: 'action' },
  { label: '±', value: 'toggle-sign', variant: 'action' },
  { label: '%', value: 'percent', variant: 'action' },
  { label: '÷', value: '/', variant: 'operator' },
  { label: '7', value: '7' },
  { label: '8', value: '8' },
  { label: '9', value: '9' },
  { label: '×', value: '*', variant: 'operator' },
  { label: '4', value: '4' },
  { label: '5', value: '5' },
  { label: '6', value: '6' },
  { label: '−', value: '-', variant: 'operator' },
  { label: '1', value: '1' },
  { label: '2', value: '2' },
  { label: '3', value: '3' },
  { label: '+', value: '+', variant: 'operator' },
  { label: '0', value: '0', className: 'col-span-2' },
  { label: '.', value: '.' },
  { label: '=', value: '=', variant: 'equals' },
]

export const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '.']

export const OPERATORS = ['+', '-', '*', '/']

/** @type {Record<import('../types/type').ButtonVariant, string>} */
export const VARIANT_CLASSES = {
  default:
    'bg-slate-700/80 text-white hover:bg-slate-600/90 active:bg-slate-500',
  operator:
    'bg-amber-500/90 text-slate-950 hover:bg-amber-400 active:bg-amber-300 font-semibold',
  action:
    'bg-slate-600/70 text-slate-200 hover:bg-slate-500/80 active:bg-slate-400/80 text-sm',
  equals:
    'bg-emerald-500 text-white hover:bg-emerald-400 active:bg-emerald-300 font-semibold',
}
