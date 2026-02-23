import { useCallback, useEffect, useState } from 'react'

import { getSpec, saveSpec } from '../services/specService'
import type { UserSpec } from '../types/spec'

const DEFAULT_SPEC: Omit<UserSpec, 'userId'> = {
  name: '',
  email: '',
  phone: '',
  education: [],
  careers: [],
  projects: [],
  skills: [],
  certifications: [],
}

export function useSpec(userId: string | undefined) {
  const [spec, setSpec] = useState<UserSpec | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (!userId) {
      setLoading(false)
      return
    }

    const fetchSpec = async () => {
      setLoading(true)
      const data = await getSpec(userId)
      if (data) {
        setSpec(data)
      } else {
        setSpec({ ...DEFAULT_SPEC, userId })
      }
      setLoading(false)
    }

    fetchSpec()
  }, [userId])

  const updateSpec = useCallback((updates: Partial<UserSpec>) => {
    setSpec((prev) => (prev ? { ...prev, ...updates } : null))
  }, [])

  const save = useCallback(async (): Promise<{ success: boolean; error?: string }> => {
    if (!spec) return { success: false, error: '스펙 정보가 없습니다.' }

    setSaving(true)
    const result = await saveSpec(spec)
    setSaving(false)
    return result
  }, [spec])

  return {
    spec,
    loading,
    saving,
    updateSpec,
    save,
  }
}
