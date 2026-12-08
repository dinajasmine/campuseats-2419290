# Week 1 reflection

Answer each question in 1–3 sentences, in your own words.

1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)? 
    = In plain DOM code (imperative) I write step by step how to change the page, like createElement and appendChild. In React (declarative) I just describe what the UI should look like for the current data, and React updates the page for me.

2. Why must a component name start with a capital letter?
    = React uses the capital letter to tell a component like <Header /> apart from a normal HTML tag like <header>. If it is lowercase, React treats it as an HTML tag and it won't work as my component.


3. What does a fragment <>...</> do, and why not just use a <div>?
    = A fragment lets me return many elements together without adding an extra element to the page. A <div> would add an extra box in the HTML that I don't need and can mess up the layout.


4. Name one benefit of splitting the UI into small components.
    = Small components are easier to read, fix and reuse. For example, I can use MenuItemCard many times for every menu item.


# Week 6 reflection
Answer in your own words (4–8 sentences each)
1. Explain, step by step, what happens from the moment you click Place order until the new order appears on your Orders page. Name the functions in your own code that run, and say why you never call setOrders yourself.
= When I click the Place Order button, handleSubmit first checks whether my name, mahallah and pickup time have been entered correctly. If all the details are valid, it calls onPlaceOrder, which is linked to handlePlaceOrder in CartPage. This function then calls placeOrders from services/orders.js to separate the cart items by vendor and save a different order for each vendor in the Firestore orders collection using writeBatch. Each order is saved with the status "Received" and a serverTimestamp. After the orders are successfully saved, handlePlaceOrder clears my cart using clearCart() and takes me to the Orders page using navigate('/orders'). On the Orders page, useMyOrders calls subscribeToMyOrders, which uses onSnapshot() to keep track of any new or updated orders in Firestore. I do not call setOrders manually because onSnapshot() automatically detects changes in Firestore and updates the Orders page, even when I change an order's status directly from the console.


2. Why is orders a top-level collection, and why does each order copy vendorName and each item’s name and price instead of storing only IDs?
= The orders collection is stored at the top level so that orders can be accessed and managed separately from vendor details. This makes it easier to view all orders made by a student, even if they have ordered from different vendors, without needing to check each vendor's collection. Each order also keeps a copy of the vendor name, item name and price instead of storing only their IDs. This is because vendor and menu details may change later, for example, when a vendor updates the price or removes an item. By saving the original details, the order history can still show what the student actually ordered and how much it cost at that time. It also means the Orders page does not need to fetch the vendor and menu details again whenever it displays an order.  

3. Your personal feature: which Firestore path and fields hold its data, and which line of your code reads it? Paste that line.
= My personal feature is a keyword search that allows users to find menu items by typing their names or part of their names. The data is stored in the Firestore path vendors/{vendorId}/menu/{itemId}. Each menu item has a name filed and a keywords array containing lowercase versions of the word prefixes. In my vendors.js file, I use array-contains to check whether the search keyword matches any value in the item's keywords array. This makes it easier for users to find the menu items even if they only type a few letters instead of the full name of the menu.

const ref = typeof word === 'string' && word ? query(menuRef, where('keywords', 'array-contains', word)) : menuRef


# Week 7 reflection
1. Copy one rule from your firestore.rules (the order or the menu rule) and explain it line by line: who is allowed, and which condition stops everyone else.
= I choose the menu rule: 
match /menu/{itemId} {
  allow read: if true;
  allow write: if isAdmin() || (signedIn() && vendorOwner(vendorId) == request.auth.uid);
}

The first line indicates that this rule applies to all fields within the menu subcollection belonging to a vendor. The setting allow read: true signifies that users can view and search through the menus without signing in. This means that students will be able to see the menus available, without creating an account. The allow write settings show that creating, updating and deleting menus can happen when the user is an admin or is the owner of the vendor. This is checked with isAdmin() and vendorOwner(vendorId). IsAdmin() checks if the role field in the users collection has the value "admin", while vendorOwner(vendorId) checks if the user's UID matches the shop owner's UID in the ownerUid field. Simply put, only admins and the shop owner can update the menu, not the students as they're not either an admin or a vendor owner. I tried this in the Rules Playground and the update from the student was denied, the one from the vendor was successful.

2. For users, vendors, menu and orders: who can read and who can write each one, according to your rules?
= For the users collection, users can only view and update their own information, while admins can access all user accounts. New users are automatically assigned the "student" role and cannot change their own roles. For the vendors collection, anyone can view shops that have been approved. Shop owners can manage their own shop details, but only admins can approve or delete a shop. For the menu collection, everyone, including guests, can view the menus, but only the shop owner or an admin can add, edit or delete menu items. For the orders collection, only the student who placed the order, the shop owner and admins can view it. Students can create their own orders and change the pickup time or cancel them while the status is still "Received", whereas shop owners can only update the order status.


3. Why is hiding the vendor buttons in React not enough to stop a student changing a menu price? What actually stops it?
Hiding the button only affects what the user sees on the page, since the React code runs in the user's own browser. A student could still open the browser console (F12) and send a request directly to Firestore using something like updateDoc, without clicking any buttons. Components like RoleRoute are mainly used to control which pages or features are shown to each role, not to secure the data itself. The actual protection comes from Firestore security rules, which are checked on Google's servers whenever someone makes a request. For example, when a student tries to edit a menu item, Firestore checks whether they are an admin or the shop owner. Since the student does not meet either condition, Firestore rejects the request with a permission-denied error, regardless of what is shown on the page.
