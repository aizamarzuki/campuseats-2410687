# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

## Week 1
- Tool(s):None
- What I asked for:
- What I kept, changed or rejected, and why:
- One thing the AI got wrong and how I fixed it:

## Week 2
- Tool(s):None
- What I asked for:
- What I kept, changed or rejected, and why:
- One thing the AI got wrong and how I fixed it:

## Week 3
- Tool(s): Gemini
- What I asked for: 
  1. How to properly implement `useEffect` for fetching mock vendor data from `/api/vendors.json` using `AbortController` cleanup, and handling `loading`, `error`, and `reloadKey` states.
  2. Diagnosing why the app remained stuck on "Loading menus..." despite the network tab showing a successful HTTP 304 response during the `useEffect` fetch.
  3. Implementing cart state operations (`handleAddToCart`, `handleChangeQty`, `handleRemove`) and computing totals dynamically using `cart.reduce(...)` across `App.jsx`, `CartPage.jsx`, and `CartItem.jsx`.
  4. Setting up controlled form inputs and validation rules (Name, Mahallah selection, Pickup Time between 07:00 and 22:00) in `CheckoutForm.jsx`.
  5. Clarifying Task B1 guidelines for formatting and combining classmates' JSON data inside `public/api/vendors.json`.
- What I kept, changed or rejected, and why:
  - Kept the `useEffect` asynchronous fetch pattern with `AbortController` (`return () => controller.abort()`) and `reloadKey` dependency to strictly fulfill Lab 3 requirements.
  - Kept setting `setLoading(false)` explicitly inside `.then()` and error handlers so the loading spinner unmounts when the fetch finishes.
  - Kept updating cart items immutably (updating `qty` or filtering) instead of mutating state directly with `cart.push()`.
  - Kept deriving total prices on the fly using `.reduce()` instead of redundantly storing totals in state.
- One thing the AI got wrong and how I fixed it: The AI spotted a single-letter casing bug where `if (Loading)` in `App.jsx` was checking the imported `<Loading />` component function reference (which always evaluates to truthy) instead of the `loading` boolean state variable (lowercase `l`). Changing `Loading` to `loading` allowed the `useEffect` completion state to render the main vendor view.

## Week 4
- Tool(s): Gemini
- What I Asked:
  1. How to migrate global state to `CartProvider` and write `useCart`, `useLocalStorage`, and `useVendors` custom hooks.
  2. How to implement client-side routing using React Router 8 (`BrowserRouter`, `Routes`, `Route`, `Outlet`, `NavLink`, `useParams` `useNavigate`).
  3. How to implement Week 4 step for Digit 7 personal feature (persisting item notes in order history).
  4. How to add `try/catch` error boundaries around `JSON.parse` and `localStorage.setItem` inside the `useLocalStorage.js` custom hook.
- What I kept, changed or rejected, and why:
  1. Created `CartProvider` supplying cart state, order history, and `updateNote` handler.
  2. Rendered saved item notes under each line item on `OrdersPage.jsx`.
- One thing the AI got wrong and how I fixed it:
The AI generated code importing components from `react-router-dom`, which is obsolete in React Router 8 where all routing hooks and elements are imported directly from `react-router`. I updated all imports to `from 'react-router'`.

## Week 5:
- Tool(s): Gemini
- What I Asked:
  1. How to integrate Firebase Authentication (Email/Password & Google Sign-In) with Vite environment variables.
  2. How to construct `<AuthProvider>` and `useAuth` hook with an `onAuthStateChanged` observer.
  3. How to write `<ProtectedRoute>` to handle user loading states and redirect guests to `/login` with return parameters.
  4. How to enforce Digit 7 Week 5 requirement (displaying "Log in to add notes" for guests).
- What I Kept / Changed:
  1. Kept the exact `authErrorMessage` utility function to map Firebase error codes to readable labels.
  2. Rendered conditional login call-to-actions in `CartItem.jsx` based on active `user` context.
- One Thing the AI Got Wrong:
  - The AI omitted the `loading` check inside `ProtectedRoute.jsx`, causing a quick red screen flash of `/login` on page refresh before Firebase restored authentication state. I fixed it by returning `<Loading />` while `loading` is true.

## Week 6
- Tool(s): Gemini
- What I asked:
  1. How to migrate vendor menus and orders from local storage and static JSON into Cloud Firestore collections and subcollections (`vendors/{vendorId}/menu`).
  2. How to write a batch-seeding utility (`seedDemoData`) and real-time `onSnapshot` listeners inside `src/services/vendors.js` and `src/services/orders.js` with proper `useEffect` cleanup functions.
  3. How to update `placeOrders` and `OrdersPage.jsx` to persist and display my Digit 7 personal feature (**Order Notes Per Item**) in Firestore.
  4. How to troubleshoot missing `/seed` route 404 errors and empty vendor listings prior to seeding.
- What I kept, changed or rejected, and why:
  1. Kept the service-layer separation (`src/services/vendors.js` and `src/services/orders.js`) so React components stay clean and only consume hooks (`useVendors`, `useVendor`, `useMyOrders`).
  2. Added an explicit `note` field inside the `items` array of `placeOrders` so custom item notes save directly to Firestore and render live on `/orders`.
  3. Added the missing `/seed` route inside `App.jsx` under `import.meta.env.DEV` so demo data could be uploaded to Firestore without exposing the route in production.
- One thing the AI got wrong and how I fixed it:**
  When formatting `order.createdAt` on `OrdersPage.jsx`, the AI initially called `.toDate()` directly on `createdAt`. Because `serverTimestamp()` is temporarily `null` on the client right after `batch.commit()` before the server responds, it caused a null-reference crash; I fixed it with a ternary fallback (`order.createdAt ? order.createdAt.toDate().toLocaleString('en-MY') : 'just now'`).

## Week 7
- Tool(s): Gemini
- What I asked for:
  1. How to model user roles (`student`, `vendor`, `admin`) in `users/{uid}` and synchronize them live inside `AuthProvider.jsx` using `ensureUserProfile` and `subscribeToProfile`.
  2. How to build the generic `useSubscription` hook, `<RoleRoute>` guard, `BecomeVendorPage.jsx`, `AdminPage.jsx`, and `DashboardPage.jsx` (`VendorOrders` + `MenuManager`).
  3. How to complete the `firestore.rules` file (`TODO 4`, `TODO 5`, and `TODO 6`) using `diff(resource.data).affectedKeys().hasOnly(...)` so students, vendors, and admins are strictly authorized on the server.
  4. How to implement my Digit 7 personal feature (**Order Notes Per Item**) on `VendorOrders.jsx` and lock order `items` against post-checkout edits in `firestore.rules`.
- What I kept, changed or rejected, and why:
  1. Kept the two-listener cleanup pattern in `AuthProvider.jsx` (`stopAuth()` and `stopProfile()`) so profile listeners do not leak across account switches.
  2. Added explicit item note rendering inside `VendorOrders.jsx` so vendors see student customization notes immediately on incoming orders.
  3. Kept the strict execution order (create admin profile first, re-seed with `approved: true`, assign `ownerUid`, then deploy `firestore.rules`) to avoid empty home-page queries or `permission-denied` blocks.
- One thing the AI got wrong and how I fixed it:
  When writing the student update rule in `firestore.rules`, checking `request.resource.data.keys().hasOnly(['pickupTime'])` fails because `request.resource.data` represents the entire document after the write rather than only the changed fields. I fixed it by using `request.resource.data.diff(resource.data).affectedKeys().hasOnly(['pickupTime'])` so Firestore compares only the modified keys.

  ## Week 8: 
- Tool(s): Gemini
- What I asked for:
  1. How to apply React performance optimisations (`React.memo`, `useCallback`, `useMemo`, and `React.lazy` with `Suspense`) across the app and lazy-load route pages in `Layout.jsx`.
  2. How to set up Vitest and React Testing Library (`vite.config.js`, `src/setupTests.js`), extract `validateCheckout` into `src/validation.js`, and write tests for `validation.test.js`, `MenuItemCard.test.jsx`, and `ProtectedRoute.test.jsx`.
  3. How to deploy the Vite production build and `firestore.rules` to Firebase Hosting with an SPA rewrite rule in `firebase.json`.
  4. How to extract my Digit 7 personal feature (**Order notes per item**) into a pure `setItemNote` function in `src/features.js` with unit tests in `src/__tests__/features.test.js`.
  - How to draft the M2 Firebase Milestone Report, generate the Mermaid data model diagram for Figure 2.0, explain my `firestore.rules` accurately, and prepare `REFLECTION.md`.
- What I kept, changed or rejected, and why:
  1. Kept the pure `setItemNote` helper (trimming whitespace and capping notes at `MAX_NOTE_LENGTH = 120`) and wired it into `CartProvider.jsx` so the app and Vitest tests share the exact same logic.
  2. Updated Section 2.2 of the M2 report to explain my actual `firestore.rules` (`allow write:` with the `vendorOwner(vendorId)` helper and `isAdmin()`) instead of the generic example rule.
  3. Kept the `AI Use Statement` in the M2 report concise since full details live here in `AI_USAGE.md`.
- One thing the AI got wrong and how I fixed it:
  - The initial `firestore.rules` playground instructions used placeholder IDs (`<YOUR_VENDOR_ID>`), which caused a `Null value error` on line 10 inside `vendorOwner(vendorId)` when calling `get(...).data.ownerUid`. I fixed it by checking my Firestore **Data** tab and testing with real document IDs from my shop.
  Similarly, when migrating checkout to Firestore, `CheckoutForm.jsx` still called `placeOrder` from `useCart()`, throwing `TypeError: placeOrder is not a function`. I refactored it to accept `onPlaceOrder` as a prop from `CartPage.jsx` and await it asynchronously.