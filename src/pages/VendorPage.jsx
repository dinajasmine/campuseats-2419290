import { useMemo } from 'react' 
import { useParams, Link, useSearchParams } from 'react-router'
import { useVendor } from '../hooks/useVendor.js'
import { useAuth } from '../hooks/useAuth.js'
import { searchMenu } from '../features.js' 
import MenuList from '../components/MenuList.jsx'
import SearchBar from '../components/SearchBar.jsx'
import RecentSearches from '../components/SearchBox.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'

function VendorPage() {
  //get logged-in user and vendor id
  const { user } = useAuth()
  const { id } = useParams()
  //get search text from url
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('q') ?? ''
  //convert search text to lowercase and remove extra spaces
  const word = query.trim().toLowerCase() //define word
  //get vendor details and filtered menu
  const { vendor, menu, loading, error } = useVendor(id, word) //use the word

  // NEW: add the vendor details to each item, then filter with the tested searchMenu function.
  // useMemo = only recalculate when menu, vendor or query changes, not on every render.
  // It must stay ABOVE the early returns, because hooks always go first.
  const items = useMemo(() => {
    const withVendor = menu.map((item) => ({
      ...item,
      vendorName: vendor?.name,
      vendorOwnerUid: vendor?.ownerUid ?? null,
    }))
    return searchMenu(withVendor, query)
  }, [menu, vendor, query])

  //update search text in url
  function handleSearch(value) {
    setSearchParams(value ? { q: value } : {}, { replace: true })
  }

  //show loading and error message
  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} onRetry={() => window.location.reload()} />

  //show message if vendor does not exist
  if (!vendor) {
    return (
      <section>
        <h2 className="section-title">Vendor not found</h2>
        <p><Link to="/">Back to vendors</Link></p>
      </section>
    )
  }

  return (
    <section>
      <p><Link to="/">← All vendors</Link></p>
      <h2 className="section-title">Menu: {vendor.name}</h2>
      <p className="muted">{vendor.location} · Open: {vendor.openHours}</p>
      <SearchBar value={query} onChange={handleSearch} />
      <RecentSearches key={user?.uid ?? 'guest'} query={query} onPick={handleSearch} />
      {query && items.length === 0 ? (
        <p className="muted">No items match “{query}”.</p> //show message if no matching items are found
      ) : (
        <MenuList items={items} />
      )}
    </section>
  )
}

export default VendorPage