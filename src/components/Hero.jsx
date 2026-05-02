export default function Hero() {
  return (
    <section style={styles.section}>
      <div style={styles.overlay} />
      <div style={styles.content}>
        <p style={styles.eyebrow}>Agencia de viajes</p>
        <h1 style={styles.title}>
          Tu próxima aventura<br />
          <span style={styles.highlight}>empieza aquí</span>
        </h1>
        <p style={styles.subtitle}>
          Descubrí destinos únicos con paquetes diseñados para cada tipo de viajero.
          Experiencias que recordarás toda la vida.
        </p>
        <div style={styles.actions}>
          <a href="#destinos" style={styles.btnPrimary}>Ver destinos</a>
          <a href="#promociones" style={styles.btnSecondary}>Promociones</a>
        </div>
      </div>

      <div style={styles.stats}>
        {[
          { value: '+500', label: 'Viajes realizados' },
          { value: '+50', label: 'Destinos disponibles' },
          { value: '98%', label: 'Clientes satisfechos' },
        ].map((s) => (
          <div key={s.label} style={styles.stat}>
            <span style={styles.statValue}>{s.value}</span>
            <span style={styles.statLabel}>{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

const styles = {
  section: {
    position: 'relative',
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #0d2137 0%, #1A3C5E 50%, #1a5276 100%)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    paddingTop: '80px',
  },
  overlay: {
    position: 'absolute',
    inset: 0,
    backgroundImage: `
      radial-gradient(ellipse at 20% 50%, rgba(78, 205, 196, 0.15) 0%, transparent 60%),
      radial-gradient(ellipse at 80% 20%, rgba(244, 166, 35, 0.1) 0%, transparent 50%)
    `,
  },
  content: {
    position: 'relative',
    textAlign: 'center',
    padding: '2rem',
    maxWidth: '800px',
  },
  eyebrow: {
    color: '#4ECDC4',
    letterSpacing: '3px',
    textTransform: 'uppercase',
    fontSize: '0.85rem',
    fontWeight: '600',
    marginBottom: '1rem',
  },
  title: {
    fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
    fontWeight: '800',
    color: '#ffffff',
    lineHeight: '1.1',
    marginBottom: '1.5rem',
  },
  highlight: {
    color: '#F4A623',
  },
  subtitle: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: '1.1rem',
    maxWidth: '560px',
    margin: '0 auto 2.5rem',
  },
  actions: {
    display: 'flex',
    gap: '1rem',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  btnPrimary: {
    background: '#F4A623',
    color: '#1A3C5E',
    padding: '0.9rem 2rem',
    borderRadius: '999px',
    fontWeight: '700',
    fontSize: '1rem',
  },
  btnSecondary: {
    background: 'transparent',
    color: '#ffffff',
    padding: '0.9rem 2rem',
    borderRadius: '999px',
    fontWeight: '600',
    fontSize: '1rem',
    border: '2px solid rgba(255,255,255,0.4)',
  },
  stats: {
    position: 'relative',
    display: 'flex',
    gap: '3rem',
    marginTop: '4rem',
    padding: '2rem 3rem',
    background: 'rgba(255,255,255,0.05)',
    borderRadius: '16px',
    border: '1px solid rgba(255,255,255,0.1)',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  stat: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '0.3rem',
  },
  statValue: {
    fontSize: '2rem',
    fontWeight: '800',
    color: '#F4A623',
  },
  statLabel: {
    fontSize: '0.85rem',
    color: 'rgba(255,255,255,0.6)',
  },
}
