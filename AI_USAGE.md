# AI usage log
## Week 1
- Tool(s): None
- What I asked for: -
- What I kept, changed or rejected, and why: -
- One thing the AI got wrong and how I fixed it: -

## Week 2
- Tool(s): None
- What I asked for:-
- What I kept, changed or rejected, and why:-
- One thing the AI got wrong and how I fixed it:-

## Week 3
- Tool(s): Claude
- What I asked for: Guidance on how to implement my personal feature (search menu by name)
- What I kept, changed or rejected, and why: AI gave me the search box code. I kept the idea of calculating the filtered items directly in the render (derived list) instead of storing the filtered list in a new `useState`
- One thing the AI got wrong and how I fixed it: AI's suggests to delete my `items.length === 0` check which handles empty menus. I fixed it by keeping my original empty state check and add a second check for when the search query returns 0 results.

## Week 4
- Tool(s): Claude
- What I asked for: Help with the Week 4 code and why my page went blank when I used the search bar.
- What I kept, changed or rejected, and why: I kept the fix for the blank page and the search filter because they worked when I tested them. I changed the comments into my own simple words so I can explain the code.
- One thing the AI got wrong and how I fixed it: The search bar made the page blank. The console said "setQuery is not defined" and then "visibleItems is not defined". I fixed it by passing handleSearch to SearchBar and adding the visibleItems filter in VendorPage.

## Week 5
- Tool(s): Claude 
- What I asked for: Guidance on how to do my personal features (keep the last 5 search per user)
- What I kept, changed or rejected, and why: I updated the recent-searches code to work with my existing URL-based SearchBar instead of creating a separate search box. I also changed it to save searches automatically after I stop typing, since the lab doesn't require a Save button.
- One thing the AI got wrong and how I fixed it: I was given a SearchBox component that stored searches using useState, but my VendorPage uses a SearchBar component that stores the search in the URL (?q=) and cause the search history did not appear. I adjusted the componenet into a RecentSearches component and placed below the existing SearchBar

## Week 6
- Tool(s): Claude 
- What I asked for: Guidance on how to do my personal features (search by keywords) & explanation for my errors
- What I kept, changed or rejected, and why: I kept the suggestions on using Firestore's array-contains to search menu items through keywords and onSnapshot() to get real-time menu updates. I also used the guidance for generating keyword prefixes and adding recent search history. I made some adjustments to the code and comments so I could understand what each line does and how the functions work more easily.
- One thing the AI got wrong and how I fixed it: I compared the suggestions with my existing code, made some changes where needed, and tested them to make sure everything worked properly.

## Week 7
- Tool(s): Claude
- What I asked for: I asked how to let vendors edit an item's search words for my personal feature (feature 0) and how to prove in the Rules Playground that student is denied.
- What I kept, changed or rejected, and why: I kept the existing role flow and security rules because they follow the lab requirements and passed my tests in the Rules Playground, where students were denied access while vendors were allowed. I also updated services/vendors.js by adding the missing list function and a makeKeywords helper to make sure the Week 6 keyword search still works for newly added menu items. Besides that, I updated the dashboard to use a separate subscribeToFullMenu function and adjusted the CSS padding and layout to make the menu names look neater and not too close to the borders.
- One thing the AI got wrong and how I fixed it: When I added the keyword search in Week 6, the AI changed subscribeToMenu to accept a search word as its second argument but did not mention that I also needed to update the other places using it. One of the old calls was still passing a function instead, which caused all vendor pages to crash. I searched my project for subscribeToMenu, found the problem and fixed the arguments. I also added a typeof check to prevent the same error from happening again.

## Week 8
- Tool(s): Claude (claude.ai)
- What I asked for: I asked how to stop every menu card from re-rendering when I add one item to the cart and how to read the React Profiler because I could not find the Profiler tab at first. I also asked why my cards still showed as re-rendering in the Profiler even after I added memo and useCallback. After I added lazy loading, I got an error saying DashboardPage was declared twice, so I asked how to fix it.
- What I kept, changed or rejected, and why: I kept the memo, useCallback and lazy loading code because the Profiler showed the menu cards being skipped after the change and npm run build listed separate files for the dashboard and admin pages. I tried extra console.log tests to find out why the cards still re-rendered then removed them once the Profiler showed it working. 
- One thing the AI got wrong and how I fixed it: When my menu cards still showed as re-rendering in the Profiler, the AI first guessed that my useLocalStorage hook was returning an unstable setter. I checked my code with it and found the setter was already stable, so that was not the cause. So I try to check all my codes from start and run again the npm run build and the memo was working.
