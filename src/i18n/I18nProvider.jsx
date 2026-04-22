import { createContext, useContext, useMemo, useState } from 'react'
import { dictionary } from './dictionary'

const I18nContext = createContext(null)

export function I18nProvider({ children }) {
  const [language, setLanguage] = useState(
    localStorage.getItem('gloriam_lang') || 'en',
  )

  const value = useMemo(() => {
    function changeLanguage(next) {
      setLanguage(next)
      localStorage.setItem('gloriam_lang', next)
    }

    function t(path) {
      const parts = path.split('.')
      let current = dictionary[language]
      for (const part of parts) {
        current = current?.[part]
      }
      return current ?? path
    }

    return { language, changeLanguage, t }
  }, [language])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const context = useContext(I18nContext)
  if (!context) {
    throw new Error('useI18n must be used inside I18nProvider')
  }
  return context
}

