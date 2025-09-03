import React from 'react'
import { Home, Plus, FileText, Settings, Activity } from 'lucide-react'

const Sidebar = ({ currentView, onNavigate }) => {
  const menuItems = [
    { id: 'dashboard', icon: Home, label: 'Dashboard', active: currentView === 'dashboard' },
    { id: 'create', icon: Plus, label: 'Create Poll', active: currentView === 'create' },
    { id: 'deployments', icon: FileText, label: 'Deployments', active: false },
    { id: 'analytics', icon: Activity, label: 'Analytics', active: false },
    { id: 'settings', icon: Settings, label: 'Settings', active: false },
  ]

  return (
    <aside className="w-64 bg-black/20 backdrop-blur-sm border-r border-white/10 p-4">
      <div className="flex items-center space-x-2 mb-8">
        <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg"></div>
        <span className="text-white font-semibold">VerifyVote</span>
      </div>
      
      <nav className="space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
              item.active
                ? 'bg-white/20 text-white'
                : 'text-gray-300 hover:text-white hover:bg-white/10'
            }`}
          >
            <item.icon className="w-5 h-5" />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
      
      <div className="mt-8 p-4 bg-white/10 rounded-lg">
        <h3 className="text-white font-medium mb-2">Quick Stats</h3>
        <div className="space-y-2 text-sm text-gray-300">
          <div className="flex justify-between">
            <span>Active Polls:</span>
            <span className="text-white">12</span>
          </div>
          <div className="flex justify-between">
            <span>Total Votes:</span>
            <span className="text-white">1,247</span>
          </div>
          <div className="flex justify-between">
            <span>Deployments:</span>
            <span className="text-white">8</span>
          </div>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar