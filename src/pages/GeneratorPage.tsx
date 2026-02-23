import { useState } from 'react'
import type { User } from '@supabase/supabase-js'

import UserProfile from '../components/UserProfile'
import { useSpec } from '../hooks/useSpec'
import { generateResume } from '../services/geminiService'
import { downloadAsPdf } from '../services/pdfService'
import { scrapeJobPosting } from '../services/scrapeService'

interface GeneratorPageProps {
  user: User
  onSignOut: () => void
  onNavigate: (page: 'dashboard' | 'generator') => void
}

function GeneratorPage({ user, onSignOut, onNavigate }: GeneratorPageProps) {
  const { spec, loading: specLoading } = useSpec(user.id)
  const [jobUrl, setJobUrl] = useState('')
  const [generatedResume, setGeneratedResume] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [status, setStatus] = useState('')
  const [error, setError] = useState('')

  const handleGenerate = async () => {
    if (!jobUrl.trim()) {
      setError('채용 공고 링크를 입력해주세요.')
      return
    }

    if (!spec || !spec.name) {
      setError('먼저 "내 스펙 관리"에서 정보를 입력해주세요.')
      return
    }

    // URL 유효성 검사
    try {
      new URL(jobUrl)
    } catch {
      setError('올바른 URL 형식이 아닙니다.')
      return
    }

    setError('')
    setIsGenerating(true)
    setGeneratedResume('')

    try {
      // 1단계: 채용 공고 내용 가져오기
      setStatus('채용 공고를 분석하고 있습니다...')
      const jobDescription = await scrapeJobPosting(jobUrl)

      // 2단계: 자기소개서 생성
      setStatus('맞춤 자기소개서를 작성하고 있습니다...')
      const result = await generateResume(spec, jobDescription)
      setGeneratedResume(result)
      setStatus('')
    } catch (err) {
      console.error('생성 에러:', err)
      if (err instanceof Error) {
        setError(err.message)
      } else {
        setError('이력서 생성 중 오류가 발생했습니다.')
      }
    } finally {
      setIsGenerating(false)
      setStatus('')
    }
  }

  const handleDownloadPdf = async () => {
    if (!generatedResume) return

    const filename = `자기소개서_${spec?.name || 'resume'}_${new Date().toISOString().split('T')[0]}`
    await downloadAsPdf(generatedResume, filename)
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
              className="px-4 py-3 text-gray-600 hover:text-primary transition-colors"
            >
              내 스펙 관리
            </button>
            <button
              onClick={() => onNavigate('generator')}
              className="px-4 py-3 text-primary border-b-2 border-primary font-medium"
            >
              이력서 생성
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">맞춤 자기소개서 생성</h2>
          <p className="text-gray-600">
            채용 공고 링크를 입력하면 자동으로 분석하여 맞춤 자기소개서를 생성합니다.
          </p>
        </div>

        {specLoading ? (
          <div className="text-center py-12">
            <p className="text-gray-500">스펙 정보를 불러오는 중...</p>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  채용 공고 링크
                </label>
                <input
                  type="url"
                  value={jobUrl}
                  onChange={(e) => setJobUrl(e.target.value)}
                  placeholder="https://www.wanted.co.kr/wd/123456"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
                <p className="mt-2 text-sm text-gray-500">
                  원티드, 사람인, 잡코리아, 점핏 등의 채용 공고 링크를 입력해주세요.
                </p>
              </div>

              {error && (
                <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-lg text-sm">
                  {error}
                </div>
              )}

              {status && (
                <div className="mb-4 p-3 bg-blue-50 text-blue-600 rounded-lg text-sm flex items-center gap-2">
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="none"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  {status}
                </div>
              )}

              <button
                onClick={handleGenerate}
                disabled={isGenerating || !jobUrl.trim()}
                className="w-full px-6 py-4 text-white bg-primary rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium text-lg"
              >
                {isGenerating ? '생성 중...' : '자기소개서 생성하기'}
              </button>
            </div>

            {generatedResume && (
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">생성된 자기소개서</h3>
                  <button
                    onClick={handleDownloadPdf}
                    className="px-4 py-2 text-white bg-green-600 rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
                  >
                    PDF 다운로드
                  </button>
                </div>
                <div className="prose max-w-none">
                  <div className="whitespace-pre-wrap text-gray-700 leading-relaxed">
                    {generatedResume}
                  </div>
                </div>
              </div>
            )}

            <div className="bg-blue-50 rounded-lg p-6">
              <h3 className="font-semibold text-gray-900 mb-2">사용 방법</h3>
              <ol className="list-decimal list-inside space-y-2 text-gray-600">
                <li>먼저 '내 스펙 관리'에서 본인의 정보를 입력하고 저장해주세요.</li>
                <li>원하는 채용 공고 페이지의 URL을 복사해주세요.</li>
                <li>위 입력창에 붙여넣기 후 '자기소개서 생성하기' 버튼을 클릭하세요.</li>
                <li>생성된 자기소개서를 확인하고 PDF로 다운로드하세요.</li>
              </ol>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default GeneratorPage
