import React from 'react'
import { Plus, Code, Zap, Shield, TrendingUp } from 'lucide-react'
import Button from '../ui/Button'
import Card from '../ui/Card'
import DeploymentCard from '../ui/DeploymentCard'
import StatsCard from '../ui/StatsCard'

const Dashboard = ({ onCreatePoll, onViewDeployment }) => {
  const mockDeployments = [
    {
      id: '1',
      name: 'Community Governance Poll',
      question: 'Should we implement proposal #142?',
      status: 'active',
      programId: 'ABC123...DEF456',
      votes: 847,
      createdAt: '2024-01-15',
      verified: true,
    },
    {
      id: '2',
      name: 'Feature Priority Poll',
      question: 'Which feature should we prioritize next?',
      status: 'completed',
      programId: 'GHI789...JKL012',
      votes: 1203,
      createdAt: '2024-01-10',
      verified: true,
    },
    {
      id: '3',
      name: 'Budget Allocation',
      question: 'How should we allocate the Q2 budget?',
      status: 'deploying',
      programId: 'MNO345...PQR678',
      votes: 0,
      createdAt: '2024-01-20',
      verified: false,
    },
  ]

  const stats = [
    { label: 'Active Polls', value: '12', change: '+3', icon: TrendingUp, color: 'emerald' },
    { label: 'Total Votes', value: '2,150', change: '+127', icon: TrendingUp, color: 'blue' },
    { label: 'Verified Deploys', value: '8', change: '+2', icon: Shield, color: 'purple' },
    { label: 'Success Rate', value: '98.5%', change: '+0.5%', icon: Zap, color: 'orange' },
  ]

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
          <p className="text-gray-300">Deploy verified Solana poll dApps with confidence</p>
        </div>
        <Button onClick={onCreatePoll} className="flex items-center space-x-2">
          <Plus className="w-4 h-4" />
          <span>Create New Poll</span>
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-white">Recent Deployments</h2>
              <Button variant="outline" size="sm">View All</Button>
            </div>
            <div className="space-y-4">
              {mockDeployments.map((deployment) => (
                <DeploymentCard
                  key={deployment.id}
                  deployment={deployment}
                  onClick={() => onViewDeployment(deployment)}
                />
              ))}
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <Button variant="outline" className="w-full justify-start" onClick={onCreatePoll}>
                <Plus className="w-4 h-4 mr-2" />
                Create Poll dApp
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Code className="w-4 h-4 mr-2" />
                View Code Templates
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Shield className="w-4 h-4 mr-2" />
                Verify Deployment
              </Button>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Platform Status</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-gray-300">Solana Network</span>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <span className="text-green-400 text-sm">Operational</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-300">IPFS Gateway</span>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <span className="text-green-400 text-sm">Operational</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-300">Build Pipeline</span>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                  <span className="text-yellow-400 text-sm">Maintenance</span>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default Dashboard