# State Management Experiment (CO1 - BT3)

This workspace contains two React applications demonstrating state management approaches.

## 1) Context API App (Simple)
Path: `context-app`

Implemented features:
- User authentication context (`AuthContext`)
- Theme toggle context (`ThemeContext`)
- Language preference context (`LanguageContext`)
- Global state access via `useContext`
- Persistence of user/theme/language in `localStorage`

## 2) Redux Toolkit App (Advanced)
Path: `redux-app`

Implemented features:
- Shopping cart with add/remove/clear
- Product list with category + text filters
- Async data fetching with `createAsyncThunk`
- Cart persistence to `localStorage`
- Redux DevTools-enabled store
- State access and dispatch via `useSelector` and `useDispatch`

## Learning Outcomes Coverage
1. State management concepts/challenges: addressed by side-by-side implementation
2. Context API for simple global state: completed in `context-app`
3. Redux Toolkit setup for complex state: completed in `redux-app`
4. Actions/reducers/store: implemented in slices + store
5. Hooks usage: `useContext`, `useSelector`, `useDispatch`
6. Async actions: `fetchProducts` thunk
7. Debugging with Redux DevTools: enabled in store config
8. Comparison of solutions:
   - Context API: lighter setup, ideal for small global state (auth/theme/language)
   - Redux Toolkit: structured, scalable, better for async flows and complex shared state

## Run Instructions
Context app:
```bash
cd context-app
npm install
npm run dev
```

Redux app:
```bash
cd redux-app
npm install
npm run dev
```
