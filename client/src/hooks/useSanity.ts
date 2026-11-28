import { useEffect, useState } from 'react'
import { client } from '@/lib/sanity'

export function useSanityQuery<T>(query: string, params: Record<string, any> = {}) {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    setLoading(true)
    client
      .fetch<T>(query, params)
      .then((res) => {
        setData(res)
        setLoading(false)
      })
      .catch((err) => {
        setError(err)
        setLoading(false)
      })
  }, [query, JSON.stringify(params)])

  return { data, loading, error }
}
