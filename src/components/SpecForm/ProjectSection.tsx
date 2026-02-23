import type { Project } from '../../types/spec'

interface ProjectSectionProps {
  projects: Project[]
  onChange: (projects: Project[]) => void
}

function ProjectSection({ projects, onChange }: ProjectSectionProps) {
  const addProject = () => {
    onChange([...projects, { name: '', role: '', period: '', description: '', techStack: '' }])
  }

  const updateProject = (index: number, field: keyof Project, value: string) => {
    const updated = projects.map((project, i) =>
      i === index ? { ...project, [field]: value } : project
    )
    onChange(updated)
  }

  const removeProject = (index: number) => {
    onChange(projects.filter((_, i) => i !== index))
  }

  return (
    <section className="bg-white rounded-lg p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900">프로젝트</h2>
        <button
          type="button"
          onClick={addProject}
          className="px-3 py-1 text-sm text-primary border border-primary rounded-lg hover:bg-primary hover:text-white transition-colors"
        >
          + 추가
        </button>
      </div>

      {projects.length === 0 ? (
        <p className="text-gray-500 text-sm">프로젝트 정보를 추가해주세요.</p>
      ) : (
        <div className="space-y-4">
          {projects.map((project, index) => (
            <div key={index} className="p-4 border border-gray-200 rounded-lg">
              <div className="flex justify-end mb-2">
                <button
                  type="button"
                  onClick={() => removeProject(index)}
                  className="text-sm text-red-500 hover:text-red-700"
                >
                  삭제
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    프로젝트명
                  </label>
                  <input
                    type="text"
                    value={project.name}
                    onChange={(e) => updateProject(index, 'name', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="프로젝트 이름"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    역할
                  </label>
                  <input
                    type="text"
                    value={project.role}
                    onChange={(e) => updateProject(index, 'role', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="팀장, 프론트엔드"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    기간
                  </label>
                  <input
                    type="text"
                    value={project.period}
                    onChange={(e) => updateProject(index, 'period', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="2023.06 - 2023.08"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    기술 스택
                  </label>
                  <input
                    type="text"
                    value={project.techStack}
                    onChange={(e) => updateProject(index, 'techStack', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="React, TypeScript, Tailwind"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    프로젝트 설명
                  </label>
                  <textarea
                    value={project.description}
                    onChange={(e) => updateProject(index, 'description', e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                    placeholder="프로젝트 설명 및 본인의 기여도를 작성해주세요."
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

export default ProjectSection
