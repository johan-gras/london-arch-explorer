import { useState, useEffect } from 'react'

const WIKI_API = 'https://en.wikipedia.org/api/rest_v1/page/summary/'

export function useWikipedia(wikiTitle) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!wikiTitle) {
      setLoading(false)
      return
    }

    const fetchData = async () => {
      setLoading(true)
      setError(null)

      try {
        const response = await fetch(`${WIKI_API}${wikiTitle}`)

        if (!response.ok) {
          throw new Error(`Failed to fetch: ${response.status}`)
        }

        const json = await response.json()

        setData({
          title: json.title,
          extract: json.extract,
          thumbnail: json.thumbnail?.source || null,
          originalImage: json.originalimage?.source || null,
          url: json.content_urls?.desktop?.page || null,
        })
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [wikiTitle])

  return { data, loading, error }
}

// Batch fetch for multiple landmarks
export async function fetchAllLandmarks(landmarks) {
  const results = await Promise.all(
    landmarks.map(async (landmark) => {
      try {
        const response = await fetch(`${WIKI_API}${landmark.wikiTitle}`)
        if (!response.ok) throw new Error('Failed')
        const json = await response.json()
        return {
          ...landmark,
          wiki: {
            extract: json.extract,
            thumbnail: json.thumbnail?.source || null,
            originalImage: json.originalimage?.source || null,
            url: json.content_urls?.desktop?.page || null,
          }
        }
      } catch {
        return {
          ...landmark,
          wiki: { extract: 'Information unavailable', thumbnail: null, originalImage: null, url: null }
        }
      }
    })
  )
  return results
}
