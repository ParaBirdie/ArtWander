import { cn } from '@/lib/utils'
import { InputHTMLAttributes, forwardRef } from 'react'
import { Search, X } from 'lucide-react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  isSearch?: boolean
  onClear?: () => void
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, isSearch, onClear, value, ...props }, ref) => {
    return (
      <div className="relative flex items-center">
        {isSearch && (
          <Search
            className="absolute left-4 text-stone-300 pointer-events-none"
            size={18}
          />
        )}
        <input
          ref={ref}
          value={value}
          className={cn(
            'w-full h-12 bg-white border border-stone-300 rounded-md px-4 text-body text-ink-black',
            'placeholder:text-stone-300',
            'focus:outline-none focus:border-ink-black focus:border-[1.5px]',
            'transition-colors duration-150',
            isSearch && 'pl-11',
            value && onClear && 'pr-10',
            className,
          )}
          {...props}
        />
        {value && onClear && (
          <button
            type="button"
            onClick={onClear}
            className="absolute right-4 text-stone-300 hover:text-stone-600 transition-colors"
          >
            <X size={16} />
          </button>
        )}
      </div>
    )
  },
)

Input.displayName = 'Input'
