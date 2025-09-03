import React from 'react'
import { clsx } from 'clsx'

const Input = ({ 
  label, 
  className = '', 
  isTextarea = false,
  ...props 
}) => {
  const Component = isTextarea ? 'textarea' : 'input'
  
  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm font-medium text-gray-300">
          {label}
        </label>
      )}
      <Component
        className={clsx(
          'w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200',
          isTextarea && 'resize-none h-20',
          className
        )}
        {...props}
      />
    </div>
  )
}

export default Input