import { useEffect } from 'react'

export function usePageTitle(title) {
  useEffect(() => {
    document.title = title
      ? `${title} · Who Really Pays for AI?`
      : 'Who Really Pays for AI?'
  }, [title])
}
