import React from 'react'
import { clsx } from 'clsx'

const Card = ({ children, variant = 'default', className = '', ...props }) => {
  const variants = {
    default: 'bg-white/10 border border-white/20 backdrop-blur-sm',
    elevated: 'bg-white/15 border border-white/25 backdrop-blur-sm shadow-card',
  }
  
  return (
    <div 
      className={clsx(
        'rounded-lg transition-all duration-200',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export default Card