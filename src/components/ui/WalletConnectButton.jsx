import React from 'react'
import { Wallet, ChevronDown } from 'lucide-react'
import { useWallet } from '../../contexts/WalletContext'
import Button from './Button'

const WalletConnectButton = () => {
  const { isConnected, walletAddress, isConnecting, connectWallet, disconnectWallet } = useWallet()

  if (isConnected) {
    return (
      <div className="relative">
        <Button variant="secondary" className="flex items-center space-x-2">
          <Wallet className="w-4 h-4" />
          <span className="hidden sm:inline">
            {walletAddress?.slice(0, 4)}...{walletAddress?.slice(-4)}
          </span>
          <ChevronDown className="w-4 h-4" />
        </Button>
      </div>
    )
  }

  return (
    <Button 
      onClick={connectWallet}
      disabled={isConnecting}
      className="flex items-center space-x-2"
    >
      {isConnecting ? (
        <>
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
          <span className="hidden sm:inline">Connecting...</span>
        </>
      ) : (
        <>
          <Wallet className="w-4 h-4" />
          <span className="hidden sm:inline">Connect Wallet</span>
        </>
      )}
    </Button>
  )
}

export default WalletConnectButton