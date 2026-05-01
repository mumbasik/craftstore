import { Link } from 'react-router-dom'

export default function Layout({ children }) {
  return (
    <div className="page-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">Craft goods with a warm handmade vibe</p>
          <Link to="/" className="brand">Craft Store</Link>
        </div>

        <nav className="nav-links">
          <Link to="/">Home</Link>
        </nav>
      </header>

      <main className="content">{children}</main>
    </div>
  )
}
