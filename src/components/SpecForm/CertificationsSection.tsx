import { useState } from 'react'

interface CertificationsSectionProps {
  certifications: string[]
  onChange: (certifications: string[]) => void
}

function CertificationsSection({ certifications, onChange }: CertificationsSectionProps) {
  const [input, setInput] = useState('')

  const addCertification = () => {
    const trimmed = input.trim()
    if (trimmed && !certifications.includes(trimmed)) {
      onChange([...certifications, trimmed])
      setInput('')
    }
  }

  const removeCertification = (cert: string) => {
    onChange(certifications.filter((c) => c !== cert))
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      addCertification()
    }
  }

  return (
    <section className="bg-white rounded-lg p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">자격증 / 수상</h2>

      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          placeholder="자격증 또는 수상 내역 입력 후 Enter"
        />
        <button
          type="button"
          onClick={addCertification}
          className="px-4 py-2 text-sm text-white bg-primary rounded-lg hover:bg-blue-600 transition-colors"
        >
          추가
        </button>
      </div>

      {certifications.length === 0 ? (
        <p className="text-gray-500 text-sm">자격증 또는 수상 내역을 추가해주세요.</p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {certifications.map((cert) => (
            <span
              key={cert}
              className="inline-flex items-center gap-1 px-3 py-1 bg-green-50 text-green-700 rounded-full text-sm"
            >
              {cert}
              <button
                type="button"
                onClick={() => removeCertification(cert)}
                className="ml-1 text-green-400 hover:text-green-600"
              >
                &times;
              </button>
            </span>
          ))}
        </div>
      )}
    </section>
  )
}

export default CertificationsSection
