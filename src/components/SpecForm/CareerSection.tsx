import type { Career } from '../../types/spec'

interface CareerSectionProps {
  careers: Career[]
  onChange: (careers: Career[]) => void
}

function CareerSection({ careers, onChange }: CareerSectionProps) {
  const addCareer = () => {
    onChange([...careers, { company: '', position: '', period: '', description: '' }])
  }

  const updateCareer = (index: number, field: keyof Career, value: string) => {
    const updated = careers.map((career, i) =>
      i === index ? { ...career, [field]: value } : career
    )
    onChange(updated)
  }

  const removeCareer = (index: number) => {
    onChange(careers.filter((_, i) => i !== index))
  }

  return (
    <section className="bg-white rounded-lg p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900">경력</h2>
        <button
          type="button"
          onClick={addCareer}
          className="px-3 py-1 text-sm text-primary border border-primary rounded-lg hover:bg-primary hover:text-white transition-colors"
        >
          + 추가
        </button>
      </div>

      {careers.length === 0 ? (
        <p className="text-gray-500 text-sm">경력 정보를 추가해주세요.</p>
      ) : (
        <div className="space-y-4">
          {careers.map((career, index) => (
            <div key={index} className="p-4 border border-gray-200 rounded-lg">
              <div className="flex justify-end mb-2">
                <button
                  type="button"
                  onClick={() => removeCareer(index)}
                  className="text-sm text-red-500 hover:text-red-700"
                >
                  삭제
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    회사명
                  </label>
                  <input
                    type="text"
                    value={career.company}
                    onChange={(e) => updateCareer(index, 'company', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="OO회사"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    직무
                  </label>
                  <input
                    type="text"
                    value={career.position}
                    onChange={(e) => updateCareer(index, 'position', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="프론트엔드 개발자"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    근무 기간
                  </label>
                  <input
                    type="text"
                    value={career.period}
                    onChange={(e) => updateCareer(index, 'period', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="2023.01 - 현재"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    업무 내용
                  </label>
                  <textarea
                    value={career.description}
                    onChange={(e) => updateCareer(index, 'description', e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                    placeholder="주요 업무 내용을 작성해주세요."
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

export default CareerSection
