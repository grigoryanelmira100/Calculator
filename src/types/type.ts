export type Operator = '+' | '-' | '*' | '/'

export type ButtonVariant = 'default' | 'operator' | 'action' | 'equals'

export type CalcButton = {
  label: string
  value: string
  variant?: ButtonVariant
  className?: string
}

export type CalcKeyProps = CalcButton & {
  onPress: (value: string) => void
}
