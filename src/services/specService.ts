import type { UserSpec } from '../types/spec'

import { supabase } from './supabase'

export async function getSpec(userId: string): Promise<UserSpec | null> {
  const { data, error } = await supabase
    .from('user_specs')
    .select('*')
    .eq('user_id', userId)
    .single()

  if (error) {
    if (error.code === 'PGRST116') {
      return null
    }
    console.error('스펙 조회 에러:', error.message)
    return null
  }

  return {
    id: data.id,
    userId: data.user_id,
    name: data.name,
    email: data.email,
    phone: data.phone,
    education: data.education || [],
    careers: data.careers || [],
    projects: data.projects || [],
    skills: data.skills || [],
    certifications: data.certifications || [],
    updatedAt: data.updated_at,
  }
}

interface SaveResult {
  success: boolean
  error?: string
}

export async function saveSpec(spec: UserSpec): Promise<SaveResult> {
  const payload = {
    user_id: spec.userId,
    name: spec.name,
    email: spec.email,
    phone: spec.phone,
    education: spec.education,
    careers: spec.careers,
    projects: spec.projects,
    skills: spec.skills,
    certifications: spec.certifications,
    updated_at: new Date().toISOString(),
  }

  const { error } = await supabase
    .from('user_specs')
    .upsert(payload, { onConflict: 'user_id' })

  if (error) {
    console.error('스펙 저장 에러:', error)
    return { success: false, error: error.message }
  }

  return { success: true }
}
