import { collection, doc, onSnapshot, query, where, addDoc, setDoc, updateDoc, deleteDoc, writeBatch, serverTimestamp } from 'firebase/firestore'
import { db } from '../firebase.js'

//turn a list of Firestore documents into plain objects with their id
const list = (s) => s.docs.map((d) => ({ id: d.id, ...d.data() }))

//generate lowercase keywords for searching
export function makeKeywords(name) {
  return name
    .toLowerCase()
    .split(/\s+/)
    .flatMap((w) => Array.from({ length: w.length }, (_, i) => w.slice(0, i + 1)))
}

//students only see approved stalls 
export function subscribeToVendors(onData, onError) {
  const q = query(collection(db, 'vendors'), where('approved', '==', true))   // TODO 2
  return onSnapshot(q, (s) => onData(list(s)), onError)
}

export function subscribeToVendor(vendorId, onData, onError) {
  return onSnapshot(
    doc(db, 'vendors', vendorId),
    (snap) => onData(snap.exists() ? { id: snap.id, ...snap.data() } : null),
    onError,
  )
}

//for vendor's menu and filter items by keyword
export function subscribeToMenu(vendorId, word, onData, onError) {
    // get vendor's menu collection
    const menuRef = collection(db, 'vendors', vendorId, 'menu')
    // no word return the whole menu, a word return only matching items (firebase)
    const ref = word ? query(menuRef, where('keywords', 'array-contains', word)) : menuRef
    return onSnapshot(
        ref,
        (snapshot) => onData(snapshot.docs.map((d) => ({ id: d.id, vendorId, ...d.data() }))),
        onError,
    )
}

//fucntion whole menu for the vendor dashboard. useSubscription calls
export function subscribeToFullMenu(vendorId, onData, onError) {
  return subscribeToMenu(vendorId, '', onData, onError)
}

//function the shop owned by this user used by the vendor dashboard
export function subscribeToMyVendor(uid, onData, onError) {
  const q = query(collection(db, 'vendors'), where('ownerUid', '==', uid))
  return onSnapshot(q, (s) => onData(list(s)[0] ?? null), onError)
}

//function shops waiting for admin approval
export function subscribeToPendingVendors(onData, onError) {
  const q = query(collection(db, 'vendors'), where('approved', '==', false))
  return onSnapshot(q, (s) => onData(list(s)), onError)
}

//function student applies to open a shop but not approved yet
export function applyAsVendor(user, { name, location, openHours }) {
  return addDoc(collection(db, 'vendors'), {
    name, location, openHours, isOpen: false,
    approved: false, ownerUid: user.uid, createdAt: serverTimestamp(),
  })
}

//function approve the stall and make its owner a vendor
export async function approveVendor(vendor) {
  const batch = writeBatch(db)
  batch.update(doc(db, 'vendors', vendor.id), { approved: true })
  batch.update(doc(db, 'users', vendor.ownerUid), { role: 'vendor' })
  await batch.commit()
}

//vendor dashboard actions
export const setVendorOpen = (vendorId, isOpen) =>
  updateDoc(doc(db, 'vendors', vendorId), { isOpen })

export async function addMenuItem(vendorId, item) {
  const ref = doc(collection(db, 'vendors', vendorId, 'menu'))
  await setDoc(ref, {
    ...item,
    photoUrl: item.photoUrl || null,
    available: true,
    keywords: makeKeywords(item.name), // keeps search working for new items
  })
}

export const setItemAvailable = (vendorId, itemId, available) =>
  updateDoc(doc(db, 'vendors', vendorId, 'menu', itemId), { available })

export const deleteMenuItem = (vendorId, itemId) =>
  deleteDoc(doc(db, 'vendors', vendorId, 'menu', itemId))

// vendor edits an item's search words
export function updateMenuKeywords(vendorId, itemId, text){
  // clean the words to lower case only and no duplicates
  const searchWords = [...new Set(text.toLowerCase().split(/[\s,]+/).filter(Boolean))]
  // rebuild keywords (every starting part of each word) so search still works
  const keywords = [...new Set(makeKeywords(searchWords.join(' ')))]
  return updateDoc(doc(db, 'vendors', vendorId, 'menu', itemId), { searchWords, keywords })
}

//add demo vendor and menu data to firestore
export async function seedDemoData(vendors) {
  const batch = writeBatch(db)
  for (const { menu, id, ...vendor } of vendors) {
    // CHANGED: seeded shops are approved demo shops with no owner yet
    batch.set(doc(db, 'vendors', id), { ...vendor, approved: true, ownerUid: null })
    //add vendor details to firestore
    for (const { id: itemId, ...item } of menu) {
        //generate lowercase keywords for searching
        const keywords = makeKeywords(item.name)

        //save menu item together with its keywords
        batch.set(doc(db, 'vendors', id, 'menu', itemId), { ...item, keywords })
    }
  }

  //save changes to firestore
  await batch.commit()
}