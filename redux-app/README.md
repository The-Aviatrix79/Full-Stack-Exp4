# Redux Toolkit App (Advanced State Management)

This app demonstrates Redux Toolkit for complex shared state.

## Features

- Product list loaded asynchronously via `createAsyncThunk`
- Category and text-based filters
- Shopping cart with add/remove/clear
- Cart persistence with `localStorage`
- Store configured for Redux DevTools
- UI wired with `useSelector` and `useDispatch`

## Key Files

- `src/app/store.js`
- `src/features/products/productSlice.js`
- `src/features/cart/cartSlice.js`
- `src/App.jsx`
- `src/main.jsx`

## Run

```bash
npm install
npm run dev
```
