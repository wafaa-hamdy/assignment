import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()

  const links = [
    { to: '/about', label: 'ABOUT' },
    { to: '/portfolio', label: 'PORTFOLIO' },
    { to: '/contact', label: 'CONTACT' },
  ]

  return (
<nav className="bg-slate-800 text-white p-4 transition duration-300 z-50 fixed  w-full font-serif">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold">
          START FRAMEWORK
        </Link>

        {/* Hamburger for small screens */}
        <button
          className="md:hidden focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>

        {/* Menu Links */}
        <div
          className={`${
            isOpen ? 'max-h-96 py-4' : 'max-h-0 overflow-hidden'
          } md:max-h-full md:flex md:items-center md:space-x-6 md:py-0 absolute md:static top-16 left-0 w-full md:w-auto bg-slate-800 text-center md:text-left transition-all duration-500 ease-in-out`}
        >
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`block py-2 md:inline hover:text-emerald-400 transition ${
                location.pathname === link.to ? 'text-emerald-400 font-bold' : ''
              }`}
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
