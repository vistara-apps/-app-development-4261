import React from 'react'
import { Bell, Settings } from 'lucide-react'
import WalletConnectButton from '../ui/WalletConnectButton'

const Header = () => {
  return (
    <header className="bg-black/20 backdrop-blur-sm border-b border-white/10 p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h1 className="text-2xl font-bold text-white">VerifyVote</h1>
          <span className="text-sm text-gray-300 bg-white/10 px-2 py-1 rounded-full">
            v1.0.0
          </span>
        </div>
        
        <div className="flex items-center space-x-4">
          <button className="p-2 text-gray-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
            <Bell className="w-5 h-5" />
          </button>
          <button className="p-2 text-gray-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
            <Settings className="w-5 h-5" />
          </button>
          <WalletConnectButton />
        </div>
      </div>
    </header>
  )
}

export default Header