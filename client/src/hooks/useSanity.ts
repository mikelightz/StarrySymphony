import { useEffect, useState } from 'react'
import { client } from '@/lib/sanity'

export function useSanityQuery<T>(query: string, params: Record<string, any> = {}) {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  const serializedParams = JSON.stringify(params)

  useEffect(() => {
    let active = true
    setLoading(true)
    setError(null)

    client
      .fetch<T>(query, JSON.parse(serializedParams))
      .then((res) => {
        if (!active) return
        setData(res)
        setLoading(false)
      })
      .catch((err) => {
        if (!active) return
        setError(err instanceof Error ? err : new Error(String(err)))
        setLoading(false)
      })

    return () => {
      active = false
    }
  }, [query, serializedParams])

  return { data, loading, error }
}