import { cn } from '@/lib/utils'
import { ButtonHTMLAttributes, forwardRef } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'accent'
type ButtonSize = 'sm' | 'md' | 'lg'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: 'bg-ink-black text-white hover:opacity-90 active:scale-[0.97] active:opacity-85',
  secondary: 'bg-transparent border border-ink-black text-ink-black hover:bg-ink-black/5 active:scale-[0.97]',
  ghost: 'bg-transparent text-stone-600 hover:bg-ink-black/5 active:scale-[0.97]',
  accent: 'bg-clay text-white hover:opacity-90 active:scale-[0.97] active:opacity-85',
}

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'h-9 px-4 text-caption',
  md: 'h-11 px-6 text-body',
  lg: 'h-[50px] px-6 text-body',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'lg', disabled, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled}
        className={cn(
          'inline-flex items-center justify-center rounded-full font-medium transition-all duration-100 select-none',
          variantStyles[variant],
          sizeStyles[size],
          disabled && 'opacity-40 cursor-not-allowed pointer-events-none',
          className,
        )}
        {...props}
      >
        {children}
      </button>
    )
  },
)

Button.displayName = 'Button'
