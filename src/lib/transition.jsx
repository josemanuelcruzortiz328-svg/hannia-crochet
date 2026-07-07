import { createContext, useContext } from 'react'

// Provides go(to): cover the screen with rose panels, then navigate.
export const TransitionContext = createContext({ go: () => {} })
export const useTransition = () => useContext(TransitionContext)

// Internal link that routes through the page transition instead of a hard nav.
export function TLink({ to, children, className, onClick, ...rest }) {
  const { go } = useTransition()
  return (
    <a
      href={to}
      className={className}
      onClick={(e) => { e.preventDefault(); onClick?.(e); go(to) }}
      {...rest}
    >
      {children}
    </a>
  )
}
