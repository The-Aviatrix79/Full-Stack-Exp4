import { AuthProvider } from './contexts/AuthContext'
import { ThemeProvider } from './contexts/ThemeContext'
import { LanguageProvider } from './contexts/LanguageContext'
import ContextDemo from './components/ContextDemo'
import './App.css'

function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <LanguageProvider>
          <div className="App">
            <h1>State Management Experiment</h1>
            <ContextDemo />
          </div>
        </LanguageProvider>
      </ThemeProvider>
    </AuthProvider>
  )
}

export default App
