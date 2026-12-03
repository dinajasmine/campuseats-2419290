import { NavLink } from 'react-router'
import { useCart } from '../hooks/useCart.js'
import { useNavigate } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'

function Header() {
  const { count } = useCart()   //total up items in cart directly from context (no need to pass props)
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  async function handleLogout(){
    await logout()
    navigate('/')
  }

  return (
    <header className="header">
      <h1 className="logo">CampusEats</h1>
      <nav className="nav">
        {/* NavLink = macam <a> tapi tak reload page & auto highlight kalau tengah kat page tu.
            "end" untuk "/" supaya dia tak highlight kat semua page */}
        <NavLink to="/" end>Vendors</NavLink>
        <NavLink to="/orders">My Orders</NavLink>
        <NavLink to="/cart" className="cart">
          Cart <span className="badge">{count}</span>
        </NavLink>
        {user ? (
          <>
            <span className="user-name">Hi, {user.displayName || user.email}</span>
            <button type="button" className="link" onClick={handleLogout}>Log out</button>
          </>
        ) : (
          <NavLink to="/login">Log in</NavLink>
        )}
      </nav>
    </header>
  )
}
export default Header