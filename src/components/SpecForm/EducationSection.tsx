import type { Education } from '../../types/spec'

interface EducationSectionProps {
  education: Education[]
  onChange: (education: Education[]) => void
}

function EducationSection({ education, onChange }: EducationSectionProps) {
  const addEducation = () => {
    onChange([...education, { school: '', major: '', degree: '', graduationYear: '' }])
  }

  const updateEducation = (index: number, field: keyof Education, value: string) => {
    const updated = education.map((edu, i) =>
      i === index ? { ...edu, [field]: value } : edu
    )
    onChange(updated)
  }

  const removeEducation = (index: number) => {
    onChange(education.filter((_, i) => i !== index))
  }

  return (
    <section className="bg-white rounded-lg p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900">학력</h2>
        <button
          type="button"
          onClick={addEducation}
          className="px-3 py-1 text-sm text-primary border border-primary rounded-lg hover:bg-primary hover:text-white transition-colors"
        >
          + 추가
        </button>
      </div>

      {education.length === 0 ? (
        <p className="text-gray-500 text-sm">학력 정보를 추가해주세요.</p>
      ) : (
        <div className="space-y-4">
          {education.map((edu, index) => (
            <div key={index} className="p-4 border border-gray-200 rounded-lg">
              <div className="flex justify-end mb-2">
                <button
                  type="button"
                  onClick={() => removeEducation(index)}
                  className="text-sm text-red-500 hover:text-red-700"
                >
                  삭제
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    학교명
                  </label>
                  <input
                    type="text"
                    value={edu.school}
                    onChange={(e) => updateEducation(index, 'school', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="OO대학교"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    전공
                  </label>
                  <input
                    type="text"
                    value={edu.major}
                    onChange={(e) => updateEducation(index, 'major', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="컴퓨터공학과"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    학위
                  </label>
                  <select
                    value={edu.degree}
                    onChange={(e) => updateEducation(index, 'degree', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    <option value="">선택</option>
                    <option value="고졸">고졸</option>
                    <option value="전문학사">전문학사</option>
                    <option value="학사">학사</option>
                    <option value="석사">석사</option>
                    <option value="박사">박사</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    졸업연도
                  </label>
                  <input
                    type="text"
                    value={edu.graduationYear}
                    onChange={(e) => updateEducation(index, 'graduationYear', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="2024"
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

export default EducationSection
