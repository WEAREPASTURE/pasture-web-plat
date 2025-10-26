import React from 'react'
import { clsx } from 'clsx'

interface MetricCardProps {
  title: string
  value: string | number
  change?: string
  changeType?: 'positive' | 'negative' | 'neutral'
  icon?: React.ReactNode
  bgColor?: 'mint' | 'peach' | 'blue' | 'lavender'
  className?: string
}

const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  change,
  changeType = 'positive',
  icon,
  bgColor = 'mint',
  className = ''
}) => {
  const bgColorClasses = {
    mint: 'bg-soft-mint-green/30 dark:bg-soft-mint-green/20 border-soft-mint-green/50 dark:border-soft-mint-green/30',
    peach: 'bg-light-peach/30 dark:bg-light-peach/20 border-light-peach/50 dark:border-light-peach/30',
    blue: 'bg-powder-blue/30 dark:bg-powder-blue/20 border-powder-blue/50 dark:border-powder-blue/30',
    lavender: 'bg-lavender/30 dark:bg-lavender/20 border-lavender/50 dark:border-lavender/30'
  }
  
  const changeColorClasses = {
    positive: 'text-green-600 dark:text-green-400',
    negative: 'text-red-600 dark:text-red-400',
    neutral: 'text-gray-600 dark:text-gray-400'
  }

  return (
    <div className={clsx(
      'flex flex-col gap-2 rounded-lg p-6 border',
      bgColorClasses[bgColor],
      className
    )}>
      <div className="flex items-center gap-3">
        {icon}
        <p className="text-gray-700 dark:text-gray-200 text-lg font-semibold">{title}</p>
      </div>
      <p className="text-gray-900 dark:text-white font-display text-5xl">{value}</p>
      {change && (
        <p className={clsx('text-base font-bold', changeColorClasses[changeType])}>
          {change}
        </p>
      )}
    </div>
  )
}

export default MetricCard


