import { useEffect } from 'react'
import { useAuth } from '../hooks/useAuth.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'

// shows last 5 searches of signed-in user as quick buttons
// saves search automatically once the user stops typing
function RecentSearches({ query, onPick }) {
  const { user } = useAuth()
  const [saved, setSaved] = useLocalStorage(`ce-searches-${user?.uid ?? 'guest'}`, []) //store searches separately for each user

  useEffect(() => {
    //clean search text
    const clean = query.trim()
    if (!user || clean.length < 2) return            
    const timer = setTimeout(() => {
      if (saved[0]?.toLowerCase() === clean.toLowerCase()) return   
      const others = saved.filter((s) => s.toLowerCase() !== clean.toLowerCase()) 
      setSaved([clean, ...others].slice(0, 5))       // add new search and keep only 5
    }, 1000)                                         // wait 1 second after typing stops
    return () => clearTimeout(timer)                 // typing again cancels the old timer
  }, [query]) 

  if (!user) return null //hide recent searches from guest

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