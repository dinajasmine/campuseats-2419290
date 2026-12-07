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
= 

2. Why is orders a top-level collection, and why does each order copy vendorName and each item’s name and price instead of storing only IDs?
= 

3. Your personal feature: which Firestore path and fields hold its data, and which line of your code reads it? Paste that line.
= 
