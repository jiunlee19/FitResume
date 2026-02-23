import type { UserSpec } from '../../types/spec'

import BasicInfoSection from './BasicInfoSection'
import CareerSection from './CareerSection'
import CertificationsSection from './CertificationsSection'
import EducationSection from './EducationSection'
import ProjectSection from './ProjectSection'
import SkillsSection from './SkillsSection'

interface SpecFormProps {
  spec: UserSpec
  saving: boolean
  onUpdate: (updates: Partial<UserSpec>) => void
  onSave: () => void
}

function SpecForm({ spec, saving, onUpdate, onSave }: SpecFormProps) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        onSave()
      }}
      className="space-y-6"
    >
      <BasicInfoSection
        name={spec.name}
        email={spec.email}
        phone={spec.phone}
        onChange={(field, value) => onUpdate({ [field]: value })}
      />

      <EducationSection
        education={spec.education}
        onChange={(education) => onUpdate({ education })}
      />

      <CareerSection
        careers={spec.careers}
        onChange={(careers) => onUpdate({ careers })}
      />

      <ProjectSection
        projects={spec.projects}
        onChange={(projects) => onUpdate({ projects })}
      />

      <SkillsSection
        skills={spec.skills}
        onChange={(skills) => onUpdate({ skills })}
      />

      <CertificationsSection
        certifications={spec.certifications}
        onChange={(certifications) => onUpdate({ certifications })}
      />

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={saving}
          className="px-6 py-3 text-white bg-primary rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {saving ? '저장 중...' : '저장하기'}
        </button>
      </div>
    </form>
  )
}

export default SpecForm
