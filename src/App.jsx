import { NavLink, Outlet } from 'react-router-dom'
import './App.css'

function App() {
  return (
    <div>
      <header className="site-header">
        <div className="header-content">
          <NavLink className="site-title" to="/">Seuss Treasury</NavLink>
          <nav aria-label="Main navigation">
            <NavLink to="/" end>Books</NavLink>
            <NavLink to="/quotes">Quotes</NavLink>
          </nav>
        </div>
      </header>
      <main><Outlet /></main>
      <footer>
        Books and words by Dr. Seuss. Data from the{' '}
        <a href="https://seussology.info/">Seussology API</a>.
      </footer>
    </div>
  )
}

export default App
