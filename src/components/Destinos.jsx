import { Link } from 'react-router-dom'

const destinos = [
  {
    slug: 'patagonia',
    nombre: 'Patagonia',
    pais: 'Argentina',
    descripcion: 'Glaciares imponentes, montañas y paisajes que quitan el aliento.',
    precio: 'desde USD 1.200',
    emoji: '🏔️',
    color: '#1A3C5E',
  },
  {
    slug: 'caribe',
    nombre: 'Caribe Colombiano',
    pais: 'Colombia',
    descripcion: 'Playas de aguas cristalinas, cultura vibrante y gastronomía única.',
    precio: 'desde USD 890',
    emoji: '🏖️',
    color: '#4ECDC4',
  },
  {
    slug: 'machu-picchu',
    nombre: 'Machu Picchu',
    pais: 'Perú',
    descripcion: 'La ciudadela inca perdida entre las nubes de los Andes.',
    precio: 'desde USD 1.050',
    emoji: '🌿',
    color: '#2E7D32',
  },
  {
    slug: 'atacama',
    nombre: 'Atacama',
    pais: 'Chile',
    descripcion: 'El desierto más árido del mundo con cielos estrellados increíbles.',
    precio: 'desde USD 780',
    emoji: '🌌',
    color: '#6A1B9A',
  },
  {
    slug: 'pantanal',
    nombre: 'Pantanal',
    pais: 'Brasil',
    descripcion: 'El humedal más grande del mundo, biodiversidad sin igual.',
    precio: 'desde USD 960',
    emoji: '🐆',
    color: '#E65100',
  },
  {
    slug: 'montevideo',
    nombre: 'Montevideo',
    pais: 'Uruguay',
    descripcion: 'Ciudad costera con rambla, cultura y gastronomía de primer nivel.',
    precio: 'desde USD 620',
    emoji: '🌊',
    color: '#0277BD',
  },
]

export default function Destinos() {
  return (
    <section id="destinos" style={styles.section}>
      <div style={styles.header}>
        <p style={styles.eyebrow}>Explorá el mundo</p>
        <h2 style={styles.title}>Destinos destacados</h2>
        <p style={styles.subtitle}>
          Seleccionamos los mejores destinos de Latinoamérica para ofrecerte experiencias únicas e irrepetibles.
        </p>
      </div>

      <div style={styles.grid}>
        {destinos.map((d) => (
          <div key={d.nombre} style={styles.card}>
            <div style={{ ...styles.cardTop, background: d.color }}>
              <span style={styles.emoji}>{d.emoji}</span>
              <div style={styles.badge}>{d.pais}</div>
            </div>
            <div style={styles.cardBody}>
              <h3 style={styles.nombre}>{d.nombre}</h3>
              <p style={styles.descripcion}>{d.descripcion}</p>
              <div style={styles.cardFooter}>
                <span style={styles.precio}>{d.precio}</span>
                <Link to={`/paquete/${d.slug}`} style={styles.btn}>Ver paquete</Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

const styles = {
  section: {
    padding: '6rem 2rem',
    background: '#F8F4EF',
  },
  header: {
    textAlign: 'center',
    marginBottom: '3.5rem',
  },
  eyebrow: {
    color: '#4ECDC4',
    letterSpacing: '3px',
    textTransform: 'uppercase',
    fontSize: '0.85rem',
    fontWeight: '600',
    marginBottom: '0.75rem',
  },
  title: {
    fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
    fontWeight: '800',
    color: '#1A3C5E',
    marginBottom: '1rem',
  },
  subtitle: {
    color: '#6B7280',
    fontSize: '1.05rem',
    maxWidth: '560px',
    margin: '0 auto',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '1.5rem',
    maxWidth: '1100px',
    margin: '0 auto',
  },
  card: {
    background: '#ffffff',
    borderRadius: '16px',
    overflow: 'hidden',
    boxShadow: '0 2px 20px rgba(0,0,0,0.07)',
    transition: 'transform 0.2s, box-shadow 0.2s',
  },
  cardTop: {
    height: '160px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  emoji: {
    fontSize: '4rem',
  },
  badge: {
    position: 'absolute',
    top: '1rem',
    right: '1rem',
    background: 'rgba(255,255,255,0.2)',
    color: '#ffffff',
    padding: '0.3rem 0.8rem',
    borderRadius: '999px',
    fontSize: '0.8rem',
    fontWeight: '600',
    backdropFilter: 'blur(4px)',
  },
  cardBody: {
    padding: '1.5rem',
  },
  nombre: {
    fontSize: '1.3rem',
    fontWeight: '700',
    color: '#1A3C5E',
    marginBottom: '0.5rem',
  },
  descripcion: {
    color: '#6B7280',
    fontSize: '0.92rem',
    marginBottom: '1.5rem',
    lineHeight: '1.6',
  },
  cardFooter: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  precio: {
    color: '#F4A623',
    fontWeight: '700',
    fontSize: '1rem',
  },
  btn: {
    background: '#1A3C5E',
    color: '#ffffff',
    padding: '0.5rem 1.2rem',
    borderRadius: '999px',
    fontSize: '0.85rem',
    fontWeight: '600',
  },
}
