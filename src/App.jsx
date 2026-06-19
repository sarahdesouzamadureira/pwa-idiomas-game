import { useState } from 'react'
import './App.css'

function App() {
  const [language, setLanguage] = useState(null)
  const [page, setPage] = useState('menu')

  if (page === 'greetings') {
    return (
      <div className="app">
        <div className="card">

          <h1>Lesson 1</h1>

          <p className="subtitle">
            Greetings
          </p>

          <div className="lesson-list">
            <button className="lang">Hello = Olá</button>
            <button className="lang">Hi = Oi</button>
            <button className="lang">Good Morning = Bom dia</button>
            <button className="lang">Good Afternoon = Boa tarde</button>
            <button className="lang">Good Night = Boa noite (ao despedir)</button>
            <button className="lang">Good Evening = Boa noite (quando chegar)</button>
          </div>

          <button className="lang back" onClick={() => setPage('english')}>
            ← Back
          </button>

        </div>
      </div>
    )
  }

  if (language === 'english') {
    return (
      <div className="app">
        <div className="card">

          <h1>🇺🇸 English</h1>

          <p className="subtitle">
            Continue your studies
          </p>

          <button className="lang" onClick={() => setPage('greetings')}>
            Lessons
          </button>
          <button className="lang">Vocabulary</button>
          <button className="lang">Speaking</button>

          <button
            className="lang back"
            onClick={() => setLanguage(null)}
          >
            ← Back
          </button>

        </div>
      </div>
    )
  }

  if (language === 'spanish') {
    return (
      <div className="app">
        <div className="card">

          <h1>🇪🇸 Español</h1>

          <p className="subtitle">
            Continúa tus estudios
          </p>

          <button className="lang">Lecciones</button>
          <button className="lang">Vocabulario</button>
          <button className="lang">Conversación</button>

          <button
            className="lang back"
            onClick={() => setLanguage(null)}
          >
            ← Back
          </button>

        </div>
      </div>
    )
  }

  if (language === 'russian') {
    return (
      <div className="app">
        <div className="card">

          <h1>🇷🇺 Русский</h1>

          <p className="subtitle">
            Продолжайте обучение
          </p>

          <button className="lang">Уроки</button>
          <button className="lang">Слова</button>
          <button className="lang">Разговор</button>

          <button
            className="lang back"
            onClick={() => setLanguage(null)}
          >
            ← Back
          </button>

        </div>
      </div>
    )
  }

  return (
    <div className="app">
      <div className="card">

        <header className="header">
          <h1>🌍 Idioma Quest</h1>

          <p className="subtitle">
            Escolha um idioma para começar sua jornada
          </p>
        </header>

        <main className="languages">

          <button
            className="lang shine"
            onClick={() => setLanguage('english')}
          >
            🇺🇸 Inglês
          </button>

          <button
            className="lang shine"
            onClick={() => setLanguage('spanish')}
          >
            🇪🇸 Espanhol
          </button>

          <button
            className="lang shine"
            onClick={() => setLanguage('russian')}
          >
            🇷🇺 Russo
          </button>

        </main>

      </div>
    </div>
  )
}

export default App