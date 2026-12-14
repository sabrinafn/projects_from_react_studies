import Header from './components/Header.jsx'
import Home from './components/Home.jsx'
import Login from './components/Login.jsx'
import Signup from './components/Signup.jsx'
import { useState } from 'react'

function App() {
  const [page, setPage] = useState('home')

  function goHome() {
    setPage('home')
  }

  return (
    <>
      <Header />
      <main>
        {page === 'home' && <Home onSelect={setPage} />}
        {page === 'login' && <Login onGoHome={goHome} />}
        {page === 'signup' && <Signup onGoHome={goHome} />}
      </main>
    </>
  )
}

export default App
