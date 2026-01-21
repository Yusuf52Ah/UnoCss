import React from 'react'

type CardVariant = 'default' | 'outline' | 'soft' | 'elevated'
type CardClickable = 'none' | 'link' | 'button'

export interface CardProps {
  title?: string
  description?: string
  imageUrl?: string
  badge?: string
  variant?: CardVariant
  clickable?: CardClickable
  className?: string
  children?: React.ReactNode
}

const base = `
  flex flex-col gap-3
  rounded-card
  bg-white dark:bg-white-900
  border border-transparent
  transition-all duration-250
`

const variants: Record<CardVariant, string> = {
  default: `${base} shadow-card hover:shadow-lg`,
  outline: `${base} border-white/20 hover:border-white/40`,
  soft: `
    ${base}
    bg-white-50 dark:bg-white-800
    hover:bg-white-100 dark:hover:bg-white-700
  `,
  elevated: `
    ${base}
    shadow-card hover:(shadow-xl translate-y--0.5)
  `,
}

const clickableMap: Record<CardClickable, string> = {
  none: '',
  link: 'cursor-pointer hover:(ring-2 ring-brand-500 ring-offset-2 ring-offset-white dark:ring-offset-white-900)',
  button: 'cursor-pointer active:scale-98',
}

export function Card({
  title,
  description,
  imageUrl,
  badge,
  variant = 'default',
  clickable = 'none',
  className = '',
  children,
}: CardProps) {
  return (
    <div className={`${variants[variant]} ${clickableMap[clickable]} ${className}`}>
      {imageUrl && (
        <img
          src={imageUrl}
          alt={title ?? 'Card image'}
          className="w-full h-40 object-cover rounded-t-card"
        />
      )}

      <div className="p-4">
        <div className="flex items-start justify-between">
          {title && <h3 className="text-lg font-600 text-white-900 dark:text-white-100">{title}</h3>}
          {badge && (
            <span className="px-2 py-0.5 text-xs rounded-full bg-brand-100 text-brand-600">
              {badge}
            </span>
          )}
        </div>

        {description && (
          <p className="text-sm text-white-600 dark:text-white-300 mt-1">
            {description}
          </p>
        )}

        {children && <div className="mt-3">{children}</div>}

        <div className="mt-4 flex gap-2">
          <button
            className="
              px-3 py-1.5 text-sm rounded-md
              bg-brand-500 text-white
              hover:bg-red-600
              focus:outline-none focus:(ring-2 ring-brand-500 ring-offset-2)
            "
          >
            Action
          </button>
          <button className="px-3 py-1.5 text-sm rounded-md border border-white/30 hover:border-red-500">
            Secondary
          </button>
        </div>
      </div>
    </div>
  )
}