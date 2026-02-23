import { useState } from 'react'

import { useAuth } from './hooks/useAuth'
import DashboardPage from './pages/DashboardPage'
import GeneratorPage from './pages/GeneratorPage'
import LoginPage from './pages/LoginPage'

type Page = 'dashboard' | 'generator'

function App() {
  const { user, loading, signInWithGoogle, signOut } = useAuth()
  const [currentPage, setCurrentPage] = useState<Page>('dashboard')

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-500">로딩 중...</div>
      </div>
    )
  }

  if (!user) {
    return <LoginPage onLogin={signInWithGoogle} />
  }

  if (currentPage === 'generator') {
    return (
      <GeneratorPage
        user={user}
        onSignOut={signOut}
        onNavigate={setCurrentPage}
      />
    )
  }

  return (
    <DashboardPage
      user={user}
      onSignOut={signOut}
      onNavigate={setCurrentPage}
    />
  )
}

export default App
