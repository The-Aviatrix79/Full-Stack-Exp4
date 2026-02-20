# Context API App (Simple Global State)

This app demonstrates Context API-based global state for:

- Authentication state
- Theme toggle
- Language preference

## Implemented Contexts

- `src/contexts/AuthContext.jsx`
	- `user`, `login`, `logout`
	- persisted user via `localStorage`
- `src/contexts/ThemeContext.jsx`
	- `theme`, `toggleTheme`
	- persisted theme via `localStorage`
- `src/contexts/LanguageContext.jsx`
	- `language`, `changeLanguage`
	- persisted language via `localStorage`

## Demo UI

`src/components/ContextDemo.jsx` uses `useAuth`, `useTheme`, and `useLanguage` with a simple UI for login, theme switching, and language change.

## Run

```bash
npm install
npm run dev
```
