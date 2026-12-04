import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

function Navbar() {
  const [open, setOpen] = useState(false)

  const links = [
    { label: 'Home', to: '/donor-home' },
    { label: 'Login', to: '/login' },
    { label: 'Register', to: '/register' },
  ]

  // NavLink khud batata hai ki ye link abhi active hai ya nahi
  const linkClass = ({ isActive }) =>
    `px-4 py-2 rounded-lg font-medium transition ${
      isActive ? 'bg-primary text-on-primary' : 'text-label hover:bg-page'
    }`

  return (
    <header className="sticky top-0 z-50 bg-card shadow-sm">
      <div className="max-w-6xl mx-auto h-16 px-4 sm:px-6 flex items-center justify-between">
        <Link to="/donor-home" className="text-2xl font-bold text-primary">
          🩸 BloodLink
        </Link>

        {/* Desktop links */}
        <nav className="hidden md:flex items-center gap-2">
          {links.map((item) => (
            <NavLink key={item.to} to={item.to} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Mobile menu button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-2xl text-heading"
          aria-label="Toggle menu"
        >
          {open ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className="md:hidden border-t border-border px-4 py-3 flex flex-col gap-1 animate-fade-down">
          {links.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={linkClass}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  )
}

export default Navbar