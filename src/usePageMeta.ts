import { useEffect } from 'react'

/** Per-page <title> + description (client-side; prerender/SSR later for full SEO). */
export function usePageMeta(title: string, description?: string) {
  useEffect(() => {
    document.title = title.includes('Maze') ? title : `${title} | Maze`
    if (description) {
      document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    }
  }, [title, description])
}
