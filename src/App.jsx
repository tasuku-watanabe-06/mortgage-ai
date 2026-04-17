import { useState } from 'react'
import LandingPage from './components/LandingPage'
import ApplicationForm from './components/ApplicationForm'
import ProcessingScreen from './components/ProcessingScreen'
import ResultsPage from './components/ResultsPage'
import BankDashboard from './components/BankDashboard'

export const PAGES = {
  LANDING: 'landing',
  FORM: 'form',
  PROCESSING: 'processing',
  RESULTS: 'results',
  BANK: 'bank',
}

export default function App() {
  const [page, setPage] = useState(PAGES.LANDING)
  const [formData, setFormData] = useState(null)
  const [scoreData, setScoreData] = useState(null)

  const handleFormSubmit = (data) => {
    setFormData(data)
    setPage(PAGES.PROCESSING)
  }

  const handleProcessingComplete = (score) => {
    setScoreData(score)
    setPage(PAGES.RESULTS)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {page === PAGES.LANDING && (
        <LandingPage onStart={() => setPage(PAGES.FORM)} onBankView={() => setPage(PAGES.BANK)} />
      )}
      {page === PAGES.FORM && (
        <ApplicationForm onSubmit={handleFormSubmit} onBack={() => setPage(PAGES.LANDING)} />
      )}
      {page === PAGES.PROCESSING && (
        <ProcessingScreen formData={formData} onComplete={handleProcessingComplete} />
      )}
      {page === PAGES.RESULTS && (
        <ResultsPage
          scoreData={scoreData}
          formData={formData}
          onBack={() => setPage(PAGES.LANDING)}
          onBankView={() => setPage(PAGES.BANK)}
        />
      )}
      {page === PAGES.BANK && (
        <BankDashboard
          scoreData={scoreData}
          formData={formData}
          onBack={() => setPage(scoreData ? PAGES.RESULTS : PAGES.LANDING)}
        />
      )}
    </div>
  )
}
