# Week 1 reflection

Answer each question in 1–3 sentences, in your own words.

1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?
Plain DOM code requires manually writing steps to find and update elements whenever data changes. React lets you just describe how the UI should look based on current state, and it automatically manages DOM updates in the background.

2. Why must a component name start with a capital letter?
JSX relies on capital letters to tell custom React components apart from built-in HTML elements. If you use lowercase, React assumes it's a standard HTML tag and fails to render your component properly.

3. What does a fragment <>...</> do, and why not just use a <div>?
A fragment lets you group multiple elements together without inserting an extra node into the actual DOM. Using a <div> adds unnecessary markup that can disrupt CSS layout styles like Flexbox or Grid.

4. Name one benefit of splitting the UI into small components.
It allows you to reuse UI code across different parts of your application while keeping individual files clean, focused, and easy to maintain or debug.

# Week 2 reflection

Answer each question in 1–3 sentences, in your own words.

1. What are props and how do they differ from state in React?
Props are read-only inputs passed from a parent component to configure a child. State is internal, mutable data owned by a component that triggers a re-render whenever it gets updated.

2. Why is a unique `key` prop required when rendering lists using `.map()`?
Keys give React a stable identity for each list item so it can accurately track additions, removals, and updates. Without unique keys, React can render wrong items or encounter performance and state issues.

3. Why does calling `setCount(count + 1)` multiple times in a single click event handler only increment the count once?
State values remain constant throughout the execution of a single render cycle. To queue multiple updates in one handler, you must pass an updater function like `setCount((prev) => prev + 1)`.

4. How do child components notify parent components about user events?
Parent components pass callback functions down to children as props. When a user interacts with the child component, it executes that callback to pass data or notifications back up to the parent.

# Week 3 reflection

Answer each question in 1–3 sentences, in your own words.

1. What is a controlled input, and what happens if an `<input>` has a `value` prop without an `onChange` handler?
A controlled input has its current value bound directly to React state. If you specify a `value` without an `onChange` handler, the input becomes read-only because user typing cannot update the state.

2. What does "lifting state up" mean, and when should it be used?
Lifting state up means relocating state to the nearest common parent component of multiple siblings. It should be used whenever sibling components need to access or synchronize the same piece of data.

3. Why should derived values (like cart totals or filtered arrays) not be stored in separate state?
Derived values can be computed on the fly during render from existing state or props. Storing them in dedicated state creates redundant state management and risks data getting out of sync.

4. What is the purpose of the cleanup function in `useEffect` when fetching data?
The cleanup function runs when a component unmounts or re-renders to abort active network requests using `AbortController.abort()`. This prevents memory leaks and avoids setting state on unmounted components.

# Week 4 reflection

Answer each question in 1–3 sentences, in your own words.

1. What is a custom hook, and why extract logic into one?
A custom hook is a JavaScript function starting with `use` that packages reusable stateful logic and React hooks. Extracting logic into a custom hook keeps components lean and allows sharing stateful behavior across multiple components.

2. What problem does the Context API solve compared to passing props?
Context solves the issue of prop drilling by providing a way to share data globally across the component tree. It lets any component access shared values—like cart state—without manually passing props down through every level.

3. How does React Router handle dynamic URL parameters like `/vendor/:id`?
React Router uses colon syntax (`:id`) to define dynamic path parameters in route paths. The component matching the route can then read the parameter values using the `useParams()` hook to display vendor-specific content.

4. How do layout routes and `<Outlet/>` simplify multi-page application structure?
Layout routes wrap shared UI elements (like headers and footers) inside a master structure. The `<Outlet/>` component acts as a dynamic slot where matching child page components get rendered based on the current URL.

## Week 6

1. Order Placement Flow & Live Updates:
   When I click "Place order" in `CheckoutForm.jsx`, `handleSubmit` validates the inputs and invokes `handlePlaceOrder` inside `CartPage.jsx`. `handlePlaceOrder` calls `placeOrders(user, cart, details)` in `src/services/orders.js`, which groups cart items by `vendorId` and uses `writeBatch` to save one document per vendor into the Firestore `orders` collection with `serverTimestamp()`. Once the batch commits, `clearCart()` empties the local cart and `navigate('/orders')` redirects to `OrdersPage.jsx`. On `OrdersPage`, the `useMyOrders` hook runs `subscribeToMyOrders`, which attaches a live `onSnapshot` listener to the user's orders. I never call `setOrders` manually because `onSnapshot` automatically pushes new documents or status updates from Firestore straight into component state.

2. Firestore Data Shape & Denormalization:
   `orders` is a top-level collection so that both students (querying by `studentUid`) and vendors (querying by `vendorId`) can fetch and filter orders easily without deep nested collection-group queries. Each order copies `vendorName`, item `name`, and `price` directly into the document so historical receipts stay accurate even if a vendor renames a dish or changes its price later.

3. Personal Feature (Digit 7 — Order Notes Per Item):
   Each item's custom note is stored inside the `items` array of each order document at `orders/{orderId}` under the `note` field (`items[].note`). In `OrdersPage.jsx`, the saved note is read and displayed using:
   ```jsx
   {item.note && item.note.trim() !== '' && <span className="muted"> — Note: <em>{item.note}</em></span>}

## Week 7

1. Order Security Rule Explained:

match /menu/{itemId} {
  allow read: if true;
  allow write: if isAdmin() || (signedIn() && vendorOwner(vendorId) == request.auth.uid);
}
•	match /menu/{itemId} - Nested inside match /vendors/{vendorId}, so it applies to every menu item document inside any vendor's menu subcollection.
•	allow read: if true; - Allows both guests and signed-in students to browse vendor menus publicly without logging in.
•	allow write: - Covers all modifying actions (create, update, and delete) in a single rule.
•	if isAdmin() - Grants write access if the signed-in user's users/{uid} document has role == 'admin'.
•	|| (signedIn() && vendorOwner(vendorId) == request.auth.uid); - Otherwise, requires the user to be authenticated (request.auth != null) and calls the vendorOwner(vendorId) helper function to confirm their UID matches the parent vendor document's ownerUid. This prevents students or rival vendors from altering prices, availability, or items.

2. Collection Access Control Summary:**
- `users/{uid}`: Readable by the owning user or an admin; creatable only by that user with `role == 'student'`; updatable by an admin (who can change roles) or the user (provided `role` stays unchanged); deletable only by an admin.
- `vendors/{vendorId}`: Readable by anyone if `approved == true`, or by the stall owner/admin if unapproved; creatable by a signed-in user with `approved == false` (or an admin); updatable by the stall owner (without changing `approved` or `ownerUid`) or an admin; deletable only by an admin.
- `vendors/{vendorId}/menu/{itemId}`: Readable publicly by everyone (`allow read: if true`); writable (create, update, delete) only by the stall's `ownerUid` or an admin.
- `orders/{orderId}`: Readable by the ordering student (`studentUid`), the stall owner (`vendorOwnerUid`), or an admin; creatable by a signed-in student with `status == 'Received'`; updatable by the vendor (status only) or the student (`pickupTime` only while `Received`); deletable only by the student while `Received`.

3. Why UI Hiding Is Not Security:
Hiding buttons or wrapping pages in `<RoleRoute>` only runs inside the user's browser, where anyone can open DevTools (F12) or call the Firestore SDK directly with `updateDoc()` to overwrite a menu item's price. Real security comes from `firestore.rules`, which Google's servers evaluate on every database request before allowing any read or write.

## Week 8

1. List your tests (at least 3). For each: what it checks, and what bug it would catch.
I wrote four Vitest test suites covering validation, UI components, route protection, and my personal feature. First, `src/__tests__/validation.test.js` checks that `validateCheckout` accepts a complete order, reports every missing field (`name`, `mahallah`, `pickupTime`), and rejects pickup times outside opening hours (`23:15`); this catches broken form validation before invalid orders ever reach Firestore. Second, `src/__tests__/MenuItemCard.test.jsx` verifies that dish names and prices render with two decimal places (`RM 7.50`), clicking **Add to cart** calls `onAdd` with the item object, and unavailable items show a disabled **Sold out** button; this prevents regressions where users could accidentally add out-of-stock items or trigger broken click handlers. Third, `src/__tests__/ProtectedRoute.test.jsx` mocks `useAuth` to confirm guests visiting `/orders` are redirected to `/login` while signed-in users see the page, catching authentication bypass or broken redirect bugs without hitting live Firebase services. Finally, `src/__tests__/features.test.js` tests my personal feature (#7: Order notes per item) via `setItemNote`, proving that normal notes are trimmed without mutating the original cart, whitespace-only notes become empty strings, and overly long notes are capped at `MAX_NOTE_LENGTH` (120 characters).

2. Your deployment: the steps you ran, your live URL, and one problem you hit (e.g. 404 on refresh) with its fix.
CampusEats is deployed to Firebase Hosting at `https://campuseats-2410687.web.app`. To set it up, I installed `firebase-tools`, authenticated with `firebase login`, and ran `firebase init hosting` while choosing `dist` as the public directory and enabling the single-page app rewrite option. I then added `"deploy": "npm run build && firebase deploy"` to `package.json` and ran `npm run deploy` to build the Vite bundle and upload both the static assets and `firestore.rules`. One problem that occurs with single-page React apps on Hosting is hitting a 404 error when refreshing or opening deep links such as `/orders` directly in a new tab. Configuring `"rewrites": [{ "source": "**", "destination": "/index.html" }]` inside `firebase.json` fixed this by routing every request back to the React app so client-side routing works cleanly.

3. One decision from Weeks 5–8 you would make differently now, and why.
Looking back across Weeks 5–8, I would standardise component prop contracts and extract pure helper functions—such as `validateCheckout` and `setItemNote`—much earlier, ideally when building the cart and checkout flow in Weeks 5–6. Keeping validation, formatting, and state-update logic directly inside React components made migrating from `localStorage` to Firestore much more error-prone. For example, leftover assumptions caused prop mismatches like `placeOrder` versus `onPlaceOrder` in `CheckoutForm.jsx` that broke checkout at runtime. Designing small, pure functions with clear inputs and outputs from the start would have prevented those bugs, simplified the Firestore refactor, and made writing Vitest unit tests significantly faster.