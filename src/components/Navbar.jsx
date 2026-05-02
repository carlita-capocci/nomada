import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'

  const sectionHref = (section) =>
    isHome ? `#${section}` : `/#${section}`

  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.logo}>
        <span style={styles.logoIcon}>✦</span>
        <span style={styles.logoText}>Nomada</span>
      </Link>

      <ul style={{ ...styles.links, ...(open ? styles.linksOpen : {}) }}>
        {['destinos', 'promociones', 'contacto'].map((item) => (
          <li key={item}>
            <a
              href={sectionHref(item)}
              style={styles.link}
              onClick={() => setOpen(false)}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </a>
          </li>
        ))}
        <li>
          <a href={sectionHref('contacto')} style={styles.cta} onClick={() => setOpen(false)}>Reservar ahora</a>
        </li>
      </ul>

      <button style={styles.burger} onClick={() => setOpen(!open)} aria-label="Menú">
        <span style={{ ...styles.bar, ...(open ? styles.barTop : {}) }} />
        <span style={{ ...styles.bar, ...(open ? styles.barMid : {}) }} />
        <span style={{ ...styles.bar, ...(open ? styles.barBot : {}) }} />
      </button>
    </nav>
  )
}

const styles = {
  nav: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '1rem 2rem',
    background: 'rgba(26, 60, 94, 0.97)',
    backdropFilter: 'blur(8px)',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  logoIcon: {
    color: '#F4A623',
    fontSize: '1.4rem',
  },
  logoText: {
    color: '#ffffff',
    fontSize: '1.5rem',
    fontWeight: '700',
    letterSpacing: '2px',
    textTransform: 'uppercase',
  },
  links: {
    display: 'flex',
    alignItems: 'center',
    gap: '2rem',
    listStyle: 'none',
  },
  linksOpen: {
    display: 'flex',
    flexDirection: 'column',
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    background: '#1A3C5E',
    padding: '1.5rem 2rem',
    gap: '1.2rem',
  },
  link: {
    color: '#ffffff',
    fontWeight: '500',
    fontSize: '0.95rem',
    letterSpacing: '0.5px',
    transition: 'color 0.2s',
  },
  cta: {
    background: '#F4A623',
    color: '#1A3C5E',
    padding: '0.6rem 1.4rem',
    borderRadius: '999px',
    fontWeight: '700',
    fontSize: '0.9rem',
  },
  burger: {
    display: 'none',
    flexDirection: 'column',
    gap: '5px',
    background: 'none',
    cursor: 'pointer',
  },
  bar: {
    display: 'block',
    width: '24px',
    height: '2px',
    background: '#ffffff',
    transition: 'all 0.3s',
  },
}
