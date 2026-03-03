import { useState, useEffect } from 'react'
import { Layout } from './components/Layout'
import { Dashboard } from './components/Dashboard'
import { PredictionForm } from './components/PredictionForm'
import { BatchPrediction } from './components/BatchPrediction'
import { fetchModelStats } from './api/client'
import type { ModelStats } from './types'

type Tab = 'dashboard' | 'predict' | 'batch'

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard')
  const [stats, setStats] = useState<ModelStats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchModelStats()
      .then(setStats)
      .catch(() => setStats(null))
      .finally(() => setLoading(false))
  }, [])

  return (
    <Layout activeTab={activeTab} onTabChange={setActiveTab}>
      {activeTab === 'dashboard' && <Dashboard stats={stats} loading={loading} />}
      {activeTab === 'predict' && <PredictionForm />}
      {activeTab === 'batch' && <BatchPrediction />}
    </Layout>
  )
}

export default App;
