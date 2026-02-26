import { useState, useEffect, useCallback } from 'react'
import { api } from '@/lib/api'
import type { Empreendimento } from '@/types/empreendimento'

export function useEmpreendimentos() {
  const [empreendimentos, setEmpreendimentos] = useState<Empreendimento[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchEmpreendimentos = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await api.list()
      setEmpreendimentos(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao carregar empreendimentos')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchEmpreendimentos()
  }, [fetchEmpreendimentos])

  return { empreendimentos, loading, error, refetch: fetchEmpreendimentos }
}
