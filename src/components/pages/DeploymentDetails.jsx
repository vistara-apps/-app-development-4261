import React from 'react'
import { ArrowLeft, ExternalLink, Copy, Shield, Activity, Code } from 'lucide-react'
import Button from '../ui/Button'
import Card from '../ui/Card'

const DeploymentDetails = ({ deployment, onBack }) => {
  if (!deployment) return null

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <Button variant="outline" onClick={onBack}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>
        <h1 className="text-3xl font-bold text-white">Deployment Details</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-white">{deployment.name}</h2>
              <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                deployment.status === 'active' ? 'bg-green-900/30 text-green-300 border border-green-500/30' :
                deployment.status === 'completed' ? 'bg-blue-900/30 text-blue-300 border border-blue-500/30' :
                'bg-yellow-900/30 text-yellow-300 border border-yellow-500/30'
              }`}>
                {deployment.status}
              </div>
            </div>
            <p className="text-gray-300 mb-6">{deployment.question}</p>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <label className="text-sm text-gray-400">Total Votes</label>
                <p className="text-2xl font-bold text-white">{deployment.votes.toLocaleString()}</p>
              </div>
              <div>
                <label className="text-sm text-gray-400">Created</label>
                <p className="text-lg text-white">{deployment.createdAt}</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm text-gray-400 mb-2 block">Program ID</label>
                <div className="flex items-center space-x-2 bg-gray-800/50 p-3 rounded-lg">
                  <code className="text-sm text-gray-300 flex-1 font-mono">{deployment.programId}</code>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => copyToClipboard(deployment.programId)}
                  >
                    <Copy className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              
              <div>
                <label className="text-sm text-gray-400 mb-2 block">dApp URL</label>
                <div className="flex items-center space-x-2 bg-gray-800/50 p-3 rounded-lg">
                  <code className="text-sm text-gray-300 flex-1 font-mono">
                    https://poll-{deployment.id}.verifyvote.app
                  </code>
                  <Button variant="outline" size="sm">
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Verification Status</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-green-900/20 border border-green-500/30 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Shield className="w-5 h-5 text-green-400" />
                  <span className="text-green-300">Source Code Verified</span>
                </div>
                <Button variant="outline" size="sm">
                  <ExternalLink className="w-4 h-4" />
                </Button>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-green-900/20 border border-green-500/30 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Shield className="w-5 h-5 text-green-400" />
                  <span className="text-green-300">Build Artifacts Pinned</span>
                </div>
                <Button variant="outline" size="sm">
                  <ExternalLink className="w-4 h-4" />
                </Button>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-green-900/20 border border-green-500/30 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Shield className="w-5 h-5 text-green-400" />
                  <span className="text-green-300">IPFS Metadata Available</span>
                </div>
                <Button variant="outline" size="sm">
                  <ExternalLink className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <Button className="w-full justify-start">
                <ExternalLink className="w-4 h-4 mr-2" />
                Visit dApp
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Code className="w-4 h-4 mr-2" />
                View Source Code
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Activity className="w-4 h-4 mr-2" />
                Analytics Dashboard
              </Button>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Network Info</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Network:</span>
                <span className="text-white">Solana Devnet</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Cluster:</span>
                <span className="text-white">https://api.devnet.solana.com</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Rent Exempt:</span>
                <span className="text-white">Yes</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Deployment Cost:</span>
                <span className="text-white">0.012 SOL</span>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Recent Activity</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span className="text-gray-300">Vote cast - 2 minutes ago</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                <span className="text-gray-300">Metadata updated - 1 hour ago</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                <span className="text-gray-300">dApp deployed - 2 days ago</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default DeploymentDetails