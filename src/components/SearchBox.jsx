import { useEffect } from 'react'
import { useAuth } from '../hooks/useAuth.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'

// Shows the last 5 searches of the signed-in user as quick buttons.
// Saves a search automatically once the user stops typing.
function RecentSearches({ query, onPick }) {
  const { user } = useAuth()
  const [saved, setSaved] = useLocalStorage(`ce-searches-${user?.uid ?? 'guest'}`, [])

  useEffect(() => {
    const clean = query.trim()
    if (!user || clean.length < 2) return            // guests and tiny words: no save
    const timer = setTimeout(() => {
      if (saved[0]?.toLowerCase() === clean.toLowerCase()) return   // already newest
      const others = saved.filter((s) => s.toLowerCase() !== clean.toLowerCase())
      setSaved([clean, ...others].slice(0, 5))       // newest first, no duplicates, max 5
    }, 1000)                                         // wait 1 second after typing stops
    return () => clearTimeout(timer)                 // typing again cancels the old timer
  }, [query]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!user) return null // guests: nothing saved, nothing shown

  return (
    <p className="muted">
      Recent:{' '}
      {saved.length === 0 && 'none yet'}
      {saved.map((term) => (
        <button key={term} type="button" className="btn btn-small btn-outline" onClick={() => onPick(term)}>
          {term}
        </button>
      ))}
    </p>
  )
}

export default RecentSearches