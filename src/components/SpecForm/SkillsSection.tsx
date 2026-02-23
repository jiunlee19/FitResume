import { useState } from 'react'

interface SkillsSectionProps {
  skills: string[]
  onChange: (skills: string[]) => void
}

function SkillsSection({ skills, onChange }: SkillsSectionProps) {
  const [input, setInput] = useState('')

  const addSkill = () => {
    const trimmed = input.trim()
    if (trimmed && !skills.includes(trimmed)) {
      onChange([...skills, trimmed])
      setInput('')
    }
  }

  const removeSkill = (skill: string) => {
    onChange(skills.filter((s) => s !== skill))
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      addSkill()
    }
  }

  return (
    <section className="bg-white rounded-lg p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">기술 스택</h2>

      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          placeholder="기술 스택 입력 후 Enter"
        />
        <button
          type="button"
          onClick={addSkill}
          className="px-4 py-2 text-sm text-white bg-primary rounded-lg hover:bg-blue-600 transition-colors"
        >
          추가
        </button>
      </div>

      {skills.length === 0 ? (
        <p className="text-gray-500 text-sm">기술 스택을 추가해주세요.</p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span
              key={skill}
              className="inline-flex items-center gap-1 px-3 py-1 bg-blue-50 text-primary rounded-full text-sm"
            >
              {skill}
              <button
                type="button"
                onClick={() => removeSkill(skill)}
                className="ml-1 text-blue-400 hover:text-blue-600"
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

export default SkillsSection
