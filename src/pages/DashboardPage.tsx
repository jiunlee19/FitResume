import type { User } from '@supabase/supabase-js'

import SpecForm from '../components/SpecForm'
import UserProfile from '../components/UserProfile'
import { useSpec } from '../hooks/useSpec'

interface DashboardPageProps {
  user: User
  onSignOut: () => void
  onNavigate: (page: 'dashboard' | 'generator') => void
}

function DashboardPage({ user, onSignOut, onNavigate }: DashboardPageProps) {
  const { spec, loading, saving, updateSpec, save } = useSpec(user.id)

  const handleSave = async () => {
    const result = await save()
    if (result.success) {
      alert('스펙이 저장되었습니다.')
    } else {
      alert(`저장에 실패했습니다.\n\n에러: ${result.error}`)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-primary">FitResume</h1>
          <UserProfile user={user} onSignOut={onSignOut} />
        </div>
      </header>

      <nav className="bg-white border-b">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex gap-4">
            <button
              onClick={() => onNavigate('dashboard')}
              className="px-4 py-3 text-primary border-b-2 border-primary font-medium"
            >
              내 스펙 관리
            </button>
            <button
              onClick={() => onNavigate('generator')}
              className="px-4 py-3 text-gray-600 hover:text-primary transition-colors"
            >
              이력서 생성
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">내 스펙 관리</h2>
          <p className="text-gray-600">
            자소서 작성에 필요한 정보를 입력해주세요.
          </p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-500">스펙 정보를 불러오는 중...</p>
          </div>
        ) : spec ? (
          <SpecForm
            spec={spec}
            saving={saving}
            onUpdate={updateSpec}
            onSave={handleSave}
          />
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500">스펙 정보를 불러올 수 없습니다.</p>
          </div>
        )}
      </main>
    </div>
  )
}

export default DashboardPage
