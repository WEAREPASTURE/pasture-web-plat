import React from 'react'

interface LogoProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const Logo: React.FC<LogoProps> = ({ size = 'md', className = '' }) => {
  const sizeClasses = {
    sm: 'text-2xl',
    md: 'text-3xl', 
    lg: 'text-4xl'
  }

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="text-primary">
        <span className="material-symbols-outlined text-4xl">grass</span>
      </div>
      <h1 className={`${sizeClasses[size]} font-display text-gray-800 dark:text-white`}>
        Pasture
      </h1>
    </div>
  )
}

export default Logo


