import { GoogleGenerativeAI } from '@google/generative-ai'

import type { UserSpec } from '../types/spec'

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY || '')

function formatSpec(spec: UserSpec): string {
  let result = ''

  result += `## 기본 정보\n`
  result += `- 이름: ${spec.name}\n`
  result += `- 이메일: ${spec.email}\n`
  result += `- 전화번호: ${spec.phone}\n\n`

  if (spec.education.length > 0) {
    result += `## 학력\n`
    spec.education.forEach((edu) => {
      result += `- ${edu.school} ${edu.major} (${edu.degree}, ${edu.graduationYear})\n`
    })
    result += '\n'
  }

  if (spec.careers.length > 0) {
    result += `## 경력\n`
    spec.careers.forEach((career) => {
      result += `- ${career.company} | ${career.position} (${career.period})\n`
      result += `  ${career.description}\n`
    })
    result += '\n'
  }

  if (spec.projects.length > 0) {
    result += `## 프로젝트\n`
    spec.projects.forEach((project) => {
      result += `- ${project.name} | ${project.role} (${project.period})\n`
      result += `  기술스택: ${project.techStack}\n`
      result += `  ${project.description}\n`
    })
    result += '\n'
  }

  if (spec.skills.length > 0) {
    result += `## 기술 스택\n`
    result += spec.skills.join(', ') + '\n\n'
  }

  if (spec.certifications.length > 0) {
    result += `## 자격증/수상\n`
    spec.certifications.forEach((cert) => {
      result += `- ${cert}\n`
    })
  }

  return result
}

export async function generateResume(
  spec: UserSpec,
  jobDescription: string
): Promise<string> {
  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' })

  const prompt = `당신은 전문 이력서 작성 컨설턴트입니다.
아래 지원자의 스펙과 채용 공고를 분석하여, 해당 포지션에 최적화된 자기소개서를 작성해주세요.

## 지원자 스펙
${formatSpec(spec)}

## 채용 공고 내용
${jobDescription}

## 작성 요청
위 정보를 바탕으로 다음 형식의 자기소개서를 작성해주세요:

1. **지원 동기** (200-300자)
   - 해당 회사와 포지션에 지원하게 된 계기
   - 회사의 비전/서비스에 대한 관심

2. **직무 역량** (300-400자)
   - 채용 공고의 요구사항과 매칭되는 본인의 역량
   - 관련 경험과 프로젝트 사례

3. **성장 경험** (200-300자)
   - 문제 해결 경험 또는 성장 스토리
   - 협업 경험

4. **입사 후 포부** (150-200자)
   - 입사 후 기여하고 싶은 부분
   - 성장 목표

각 항목의 제목을 포함하여 작성해주세요.
지원자의 실제 경험을 기반으로 구체적이고 진정성 있게 작성해주세요.
없는 경험을 지어내지 마세요.`

  const result = await model.generateContent(prompt)
  const response = result.response
  return response.text()
}
