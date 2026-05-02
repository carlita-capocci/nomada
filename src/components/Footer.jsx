export default function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <div style={styles.brand}>
          <div style={styles.logo}>
            <span style={styles.logoIcon}>✦</span>
            <span style={styles.logoText}>Nomada</span>
          </div>
          <p style={styles.tagline}>Tu próxima aventura empieza aquí.</p>
          <div style={styles.socials}>
            {['Instagram', 'Facebook', 'WhatsApp'].map((s) => (
              <a key={s} href="#" style={styles.social}>{s}</a>
            ))}
          </div>
        </div>

        <div style={styles.links}>
          <div>
            <h4 style={styles.colTitle}>Destinos</h4>
            <ul style={styles.list}>
              {['Patagonia', 'Caribe', 'Machu Picchu', 'Atacama'].map((d) => (
                <li key={d}><a href="#destinos" style={styles.link}>{d}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 style={styles.colTitle}>Agencia</h4>
            <ul style={styles.list}>
              {['Sobre nosotros', 'Promociones', 'Blog de viajes', 'Contacto'].map((i) => (
                <li key={i}><a href="#" style={styles.link}>{i}</a></li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div style={styles.bottom}>
        <p style={styles.copy}>© 2026 Nomada Viajes. Todos los derechos reservados.</p>
      </div>
    </footer>
  )
}

const styles = {
  footer: {
    background: '#0d2137',
    color: '#ffffff',
    padding: '4rem 2rem 0',
  },
  container: {
    maxWidth: '1100px',
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: '1.5fr 1fr',
    gap: '3rem',
    paddingBottom: '3rem',
    borderBottom: '1px solid rgba(255,255,255,0.1)',
  },
  brand: {},
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    marginBottom: '1rem',
  },
  logoIcon: {
    color: '#F4A623',
    fontSize: '1.4rem',
  },
  logoText: {
    fontSize: '1.4rem',
    fontWeight: '700',
    letterSpacing: '2px',
    textTransform: 'uppercase',
  },
  tagline: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: '0.9rem',
    marginBottom: '1.5rem',
  },
  socials: {
    display: 'flex',
    gap: '1rem',
  },
  social: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: '0.85rem',
    padding: '0.4rem 0.9rem',
    border: '1px solid rgba(255,255,255,0.15)',
    borderRadius: '999px',
  },
  links: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '2rem',
  },
  colTitle: {
    color: '#F4A623',
    fontSize: '0.85rem',
    fontWeight: '700',
    letterSpacing: '1px',
    textTransform: 'uppercase',
    marginBottom: '1rem',
  },
  list: {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.6rem',
  },
  link: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: '0.9rem',
  },
  bottom: {
    maxWidth: '1100px',
    margin: '0 auto',
    padding: '1.5rem 0',
  },
  copy: {
    color: 'rgba(255,255,255,0.3)',
    fontSize: '0.85rem',
    textAlign: 'center',
  },
}
