import React, { useState } from 'react'
import Header from './components/layout/Header'
import Sidebar from './components/layout/Sidebar'
import Dashboard from './components/pages/Dashboard'
import CreatePoll from './components/pages/CreatePoll'
import DeploymentDetails from './components/pages/DeploymentDetails'

function App() {
  const [currentView, setCurrentView] = useState('dashboard')
  const [selectedDeployment, setSelectedDeployment] = useState(null)

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return (
          <Dashboard 
            onCreatePoll={() => setCurrentView('create')}
            onViewDeployment={(deployment) => {
              setSelectedDeployment(deployment)
              setCurrentView('deployment')
            }}
          />
        )
      case 'create':
        return (
          <CreatePoll 
            onBack={() => setCurrentView('dashboard')}
            onDeploy={() => setCurrentView('dashboard')}
          />
        )
      case 'deployment':
        return (
          <DeploymentDetails 
            deployment={selectedDeployment}
            onBack={() => setCurrentView('dashboard')}
          />
        )
      default:
        return <Dashboard onCreatePoll={() => setCurrentView('create')} />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      <div className="flex h-screen">
        <Sidebar currentView={currentView} onNavigate={setCurrentView} />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header />
          <main className="flex-1 overflow-y-auto p-6">
            <div className="max-w-7xl mx-auto">
              {renderContent()}
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}

export default App