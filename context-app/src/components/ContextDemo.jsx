import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';

const translations = {
  en: {
    welcome: 'Welcome',
    login: 'Login',
    logout: 'Logout',
    theme: 'Toggle Theme',
    language: 'Change Language',
    username: 'Username',
  },
  es: {
    welcome: 'Bienvenido',
    login: 'Iniciar sesión',
    logout: 'Cerrar sesión',
    theme: 'Cambiar tema',
    language: 'Cambiar idioma',
    username: 'Usuario',
  },
  fr: {
    welcome: 'Bienvenue',
    login: 'Connexion',
    logout: 'Déconnexion',
    theme: 'Changer le thème',
    language: 'Changer de langue',
    username: 'Nom d’utilisateur',
  },
};

const ContextDemo = () => {
  const { user, login, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { language, changeLanguage } = useLanguage();
  const [username, setUsername] = React.useState('User123');

  const t = translations[language];

  return (
    <div style={{
      background: theme === 'light' ? '#fff' : '#333',
      color: theme === 'light' ? '#000' : '#fff',
      padding: '20px',
      borderRadius: '8px',
      textAlign: 'center',
      border: '1px solid #ccc'
    }}>
      <h2>Context API Demo</h2>
      <p>{t.welcome}, {user ? user.username : 'Guest'}!</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'center' }}>
        {user ? (
          <button onClick={logout}>{t.logout}</button>
        ) : (
          <>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder={t.username}
              style={{ padding: '8px', borderRadius: '6px', border: '1px solid #bbb' }}
            />
            <button onClick={() => login(username || 'User123')}>{t.login}</button>
          </>
        )}

        <button onClick={toggleTheme}>
          {t.theme} ({theme})
        </button>

        <select
          value={language}
          onChange={(e) => changeLanguage(e.target.value)}
          style={{ padding: '5px' }}
        >
          <option value="en">English</option>
          <option value="es">Español</option>
          <option value="fr">Français</option>
        </select>
      </div>
    </div>
  );
};

export default ContextDemo;
