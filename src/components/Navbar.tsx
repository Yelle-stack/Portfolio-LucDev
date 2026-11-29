import { Container, Menu, X, Sun, Moon } from "lucide-react"
import { useState } from "react"

const links = [
  { href: "#Home", label: "Accueil" },
  { href: "#About", label: "À propos" },
  { href: "#Experiences", label: "Mes expériences" },
  { href: "#Projects", label: "Mes projets" },
  { href: "#Contact", label: "Contact" },
]

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <nav
      className="flex justify-between items-center p-4 relative"
      aria-label="Navigation principale"
    >
      {/* Logo */}
      <a href="#" className="flex items-center font-bold text-xl">
        <Container className="mr-2" />
        LUC
        <span className="text-accent">DEV</span>
      </a>

      {/* Menu desktop */}
      <ul className="hidden md:flex space-x-4">
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href} className="btn btn-sm btn-ghost">
              {link.label}
            </a>
          </li>
        ))}
      </ul>

      {/* Actions : thème + bouton menu mobile */}
      <div className="flex items-center gap-2">
        {/* Bascule thème clair / sombre */}
        <label className="swap swap-rotate btn btn-ghost btn-sm btn-circle">
          <input
            type="checkbox"
            className="theme-controller"
            value="light"
            aria-label="Changer de thème"
          />
          <Sun className="swap-on w-5 h-5" />
          <Moon className="swap-off w-5 h-5" />
        </label>

        {/* Bouton menu mobile */}
        <button
          className="md:hidden btn btn-sm btn-ghost"
          onClick={toggleMenu}
          aria-label="Ouvrir ou fermer le menu"
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Menu mobile */}
      {isMenuOpen && (
        <ul className="absolute top-full left-0 right-0 bg-base-100 shadow-lg md:hidden flex flex-col space-y-2 p-4 z-10">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="btn btn-sm btn-ghost w-full justify-start"
                onClick={toggleMenu}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  )
}

export default Navbar
