import { useEffect, useState } from 'react'
import { subscribeToVendor, subscribeToMenu } from '../services/vendors.js'

//word = search word, changes whenever user types
export function useVendor(vendorId, word = '') {
  const [vendor, setVendor] = useState(undefined) //undefined = loading
  const [menu, setMenu] = useState([])
  const [error, setError] = useState(null) //null = not found

  useEffect(() => {
    const stopVendor = subscribeToVendor(vendorId, setVendor, (err) => setError(err.message))
    const stopMenu = subscribeToMenu(vendorId, word, setMenu, (err) => setError(err.message))
    return () => {
      stopVendor()
      stopMenu()
    }
  }, [vendorId, word])

  return { vendor, menu, loading: vendor === undefined && !error, error }
}