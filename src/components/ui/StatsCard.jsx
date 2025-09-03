import React from 'react'
import Card from './Card'

const StatsCard = ({ label, value, change, icon: Icon, color }) => {
  const colorClasses = {
    emerald: 'text-emerald-400',
    blue: 'text-blue-400',
    purple: 'text-purple-400',
    orange: 'text-orange-400',
  }

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-400 mb-1">{label}</p>
          <p className="text-2xl font-bold text-white">{value}</p>
          <p className={`text-sm ${colorClasses[color]} flex items-center space-x-1 mt-1`}>
            <Icon className="w-3 h-3" />
            <span>{change}</span>
          </p>
        </div>
        <div className={`p-3 rounded-lg bg-${color}-900/30`}>
          <Icon className={`w-6 h-6 ${colorClasses[color]}`} />
        </div>
      </div>
    </Card>
  )
}

export default StatsCard