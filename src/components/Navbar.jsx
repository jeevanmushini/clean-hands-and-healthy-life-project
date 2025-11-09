import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/handwashing', label: 'Handwashing' },
  { to: '/foodstorage', label: 'Food Storage' },
  { to: '/tutorials', label: 'Tutorials' },
  { to: '/activities', label: 'Activities' },
  { to: '/resources', label: 'Resources' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-white/80 backdrop-blur shadow-soft">
      <div className="container-responsive flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2 font-extrabold text-primary text-lg">
          <span className="text-2xl">🧼</span>
          <span>CleanHands & SafeFood</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `font-medium hover:text-primary transition ${isActive ? 'text-primary' : 'text-text'}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <button className="md:hidden" aria-label="Toggle Menu" onClick={() => setOpen((v) => !v)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t bg-white">
          <div className="container-responsive py-4 grid gap-3">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `py-2 ${isActive ? 'text-primary font-semibold' : 'text-text'}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}


