import { collection, doc, onSnapshot, writeBatch, query, where,} from 'firebase/firestore'
import { db } from '../firebase.js'

export function subscribeToVendors(onData, onError) {
  return onSnapshot(
    collection(db, 'vendors'),
    (snapshot) => onData(snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))),  // ...d.data() is essential
    onError,
  )
}

export function subscribeToVendor(vendorId, onData, onError) {
  return onSnapshot(
    doc(db, 'vendors', vendorId),
    (snap) => onData(snap.exists() ? { id: snap.id, ...snap.data() } : null),
    onError,
  )
}

export function subscribeToMenu(vendorId, word, onData, onError) {
    const menuRef = collection(db, 'vendors', vendorId, 'menu')
    // no word return the whole menu, a word return only matching items (firebase)
    const ref = word ? query(menuRef, where('keywords', 'array-contains', word)) : menuRef
    return onSnapshot(
        ref,
        (snapshot) => onData(snapshot.docs.map((d) => ({ id: d.id, vendorId, ...d.data() }))),
        onError,
    )
}

export async function seedDemoData(vendors) {
  const batch = writeBatch(db)
  for (const { menu, id, ...vendor } of vendors) {
    batch.set(doc(db, 'vendors', id), vendor)
    for (const { id: itemId, ...item } of menu) {
        const keywords = item.name
            .toLowerCase()
            .split(/\s+/)
            .flatMap((w) => Array.from({ length: w.length }, (_, i) => w.slice(0, i + 1)))
        batch.set(doc(db, 'vendors', id, 'menu', itemId), { ...item, keywords })
    }
  }
  await batch.commit()
}