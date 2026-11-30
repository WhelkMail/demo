import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { I18nProvider } from './i18n.tsx'
import { ThemeProvider, applyInitialTheme } from './lib/theme.tsx'
import { installDemoApi } from './demo/api'
import { installDemoBanner } from './demo/banner'

installDemoApi()
installDemoBanner()
applyInitialTheme()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <I18nProvider>
        <App />
      </I18nProvider>
    </ThemeProvider>
  </StrictMode>,
)
