import { useState, useEffect } from 'react'
import UniversalQR from './components/UniversalQR'

const isMobile = window.innerWidth < 600;

const backgroundImage = '/background.jpg'

const translations = {
  en: {
    title: 'QR Code Generator for Sightseeing',
    toggleLight: 'Light Theme',
    toggleDark: 'Dark Theme',
  },
  et: {
    title: 'QR-koodi generaator vaatamisväärsuste jaoks',
    toggleLight: 'Hele teema',
    toggleDark: 'Tume teema',
  },
  ru: {
    title: 'Генератор QR-кодов для достопримечательностей',
    toggleLight: 'Светлая тема',
    toggleDark: 'Тёмная тема',
  }
}

function App() {
  // Инициализация сразу из localStorage
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark'
  })

  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('language') || 'en'
  })

  const t = translations[language]

  // Сохраняем изменения в localStorage
  useEffect(() => {
    localStorage.setItem('theme', darkMode ? 'dark' : 'light')
  }, [darkMode])

  useEffect(() => {
    localStorage.setItem('language', language)
  }, [language])

  return (
    <div style={{ position: 'relative', width: '100vw', height: '100vh', overflow: 'hidden' }}>
      {/* Фоновое изображение */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url(${backgroundImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: darkMode ? 'brightness(0.4)' : 'brightness(1)',
          transition: 'filter 0.3s ease',
          zIndex: 0,
        }}
      />

      {/* Основной контейнер */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          width: '100%',
          height: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '2rem',
        }}
      >
        <div style={{
          backgroundColor: darkMode ? 'rgba(0, 0, 0, 0.6)' : 'rgba(255, 255, 255, 0.85)',
          color: darkMode ? '#f5f5f5' : '#111',
          borderRadius: '16px',
          padding: isMobile ? '1rem' : '2rem',
          maxWidth: isMobile ? '100%' : '800px',
          width: '95%',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
          textAlign: 'center',
          position: 'relative',
        }}>


          {/* Кнопка смены темы — слева сверху */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            style={{
              position: 'absolute',
              top: '1rem',
              left: '1rem',
              padding: '0.5rem 1rem',
              border: 'none',
              borderRadius: '8px',
              background: darkMode ? '#f1f1f1' : '#2a2a2a',        // фон
              color: darkMode ? '#111' : '#fff',   
              cursor: 'pointer',
              fontSize: '0.85rem',
              fontWeight: 500,
              transition: 'all 0.3s ease',
            }}
          >
            {darkMode ? t.toggleLight : t.toggleDark}
          </button>

          {/* Селектор языка — справа сверху */}
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            style={{
              position: 'absolute',
              top: '1rem',
              right: '1rem',
              padding: '0.3rem 0.6rem',
              borderRadius: '6px',
              border: '1px solid',
              borderColor: darkMode ? '#ccc' : '#111',
              backgroundColor: darkMode ? '#333' : '#fff',
              color: darkMode ? '#eee' : '#111',
              fontSize: '0.85rem',
            }}
          >
            <option value="en">English</option>
            <option value="et">Eesti</option>
            <option value="ru">Русский</option>
          </select>

          {/* Заголовок */}
          <h1 style={{
            marginBottom: '1rem',
            fontSize: isMobile ? '1.5rem' : '2.5rem',
            lineHeight: '1.2',
          }}>
            {t.title}
          </h1>

          {/* Основной компонент */}
          <UniversalQR
            darkMode={darkMode}
            language={language}
            setLanguage={setLanguage}
          />
        </div>
      </div>
    </div>
  )
}

export default App
