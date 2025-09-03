import React from 'react'
import { ExternalLink, Shield, AlertCircle, Clock } from 'lucide-react'
import Card from './Card'
import Button from './Button'

const DeploymentCard = ({ deployment, onClick }) => {
  const getStatusIcon = (status) => {
    switch (status) {
      case 'active':
        return <Shield className="w-4 h-4 text-green-400" />
      case 'completed':
        return <Shield className="w-4 h-4 text-blue-400" />
      case 'deploying':
        return <Clock className="w-4 h-4 text-yellow-400 animate-spin" />
      default:
        return <AlertCircle className="w-4 h-4 text-gray-400" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'text-green-300 bg-green-900/30 border-green-500/30'
      case 'completed':
        return 'text-blue-300 bg-blue-900/30 border-blue-500/30'
      case 'deploying':
        return 'text-yellow-300 bg-yellow-900/30 border-yellow-500/30'
      default:
        return 'text-gray-300 bg-gray-900/30 border-gray-500/30'
    }
  }

  return (
    <Card className="p-4 hover:bg-white/15 transition-all duration-200 cursor-pointer" onClick={() => onClick?.(deployment)}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="font-medium text-white mb-1">{deployment.name}</h3>
          <p className="text-sm text-gray-300 line-clamp-2">{deployment.question}</p>
        </div>
        <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs border ${getStatusColor(deployment.status)}`}>
          {getStatusIcon(deployment.status)}
          <span>{deployment.status}</span>
        </div>
      </div>
      
      <div className="flex items-center justify-between text-sm text-gray-400">
        <div className="flex items-center space-x-4">
          <span>{deployment.votes} votes</span>
          <span>{deployment.createdAt}</span>
          {deployment.verified && (
            <div className="flex items-center space-x-1 text-green-400">
              <Shield className="w-3 h-3" />
              <span>Verified</span>
            </div>
          )}
        </div>
        <Button variant="outline" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
          <ExternalLink className="w-3 h-3" />
        </Button>
      </div>
    </Card>
  )
}

export default DeploymentCard