import { useState } from 'react'
import { useSubscription } from '../hooks/useSubscription.js'
import { subscribeToFullMenu, addMenuItem, setItemAvailable, deleteMenuItem, updateMenuKeywords } from '../services/vendors.js'

const EMPTY = { name: '', description: '', price: '', category: '', photoUrl: '' }

// one row editor for an item's search words
function KeywordsEditor({ vendorId, item }) {
  // start from saved words or from the dish name
  const start = (item.searchWords ?? item.name.toLowerCase().split(/\s+/)).join(', ')
  const [text, setText] = useState(start)
  const [message, setMessage] = useState('')

  async function handleSave() {
    setMessage('')
    try {
      await updateMenuKeywords(vendorId, item.id, text)
      setMessage('Saved')
    } catch (err) {
      setMessage(`Could not save: ${err.message}`)
    }
  }

  return (
    <div className="order-actions">
      <label htmlFor={`kw-${item.id}`}>Search words</label>
      <input id={`kw-${item.id}`} value={text} onChange={(e) => setText(e.target.value)} />
      <button type="button" className="btn btn-small" onClick={handleSave}>Save words</button>
      {message && <span className="muted">{message}</span>}
    </div>
  )
}


function MenuManager({ vendorId }) {
  const { data: menu } = useSubscription(subscribeToFullMenu, [vendorId], [])
  const [values, setValues] = useState(EMPTY)
  const [error, setError] = useState('')

  const handleChange = (e) => setValues((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  async function handleAdd(e) {
    e.preventDefault()
    const price = Number(values.price)
    if (!values.name.trim() || !(price > 0)) return setError('Name and a price above 0 are required.')
    setError('')
    try { await addMenuItem(vendorId, { ...values, name: values.name.trim(), price }); setValues(EMPTY) }
    catch (err) { setError(err.message) }
  }

  return (
    <div className="dash-grid">
      <ul className="card cart-list">
        {menu.map((item) => (
        <li key={item.id} className="cart-line">
            <p className="cart-name">{item.name} · RM {Number(item.price).toFixed(2)}</p>
            <label>
                <input type="checkbox" checked={item.available}
                onChange={(e) => setItemAvailable(vendorId, item.id, e.target.checked)} /> Available
            </label>
            <button type="button" className="btn btn-small btn-outline"
                onClick={() => deleteMenuItem(vendorId, item.id)}>Delete</button>
            <KeywordsEditor vendorId={vendorId} item={item} />   {/* NEW */}
        </li>
        ))}
      </ul>
      <form className="card form" onSubmit={handleAdd}>
        <h3>Add an item</h3>
        <label htmlFor="item-name">Name</label>
        <input id="item-name" name="name" value={values.name} onChange={handleChange} />
        <label htmlFor="item-description">Description</label>
        <input id="item-description" name="description" value={values.description} onChange={handleChange} />
        <label htmlFor="item-price">Price (RM)</label>
        <input id="item-price" name="price" type="number" step="0.01" value={values.price} onChange={handleChange} />
        <label htmlFor="item-category">Category</label>
        <input id="item-category" name="category" value={values.category} onChange={handleChange} />
        <label htmlFor="item-photo">Photo link (optional)</label>
        <input id="item-photo" name="photoUrl" placeholder="https://..." value={values.photoUrl} onChange={handleChange} />
        {error && <p className="field-error" role="alert">{error}</p>}
        <button type="submit" className="btn">Add item</button>
      </form>
    </div>
  )
}

export default MenuManager