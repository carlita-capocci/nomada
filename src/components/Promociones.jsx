const promos = [
  {
    tag: '🔥 Más vendido',
    destino: 'Patagonia Express',
    duracion: '8 días / 7 noches',
    incluye: ['Vuelos ida y vuelta', 'Hotel 4 estrellas', 'Desayunos incluidos', 'Traslados'],
    precioOriginal: '$1.800',
    precioFinal: '$1.200',
    descuento: '33% OFF',
    color: '#1A3C5E',
    destacado: true,
  },
  {
    tag: '⚡ Oferta flash',
    destino: 'Caribe Colombiano',
    duracion: '6 días / 5 noches',
    incluye: ['Vuelos incluidos', 'Hotel frente al mar', 'Desayunos', 'City tour'],
    precioOriginal: '$1.200',
    precioFinal: '$890',
    descuento: '26% OFF',
    color: '#4ECDC4',
    destacado: false,
  },
  {
    tag: '🌟 Escapada',
    destino: 'Atacama Mágico',
    duracion: '5 días / 4 noches',
    incluye: ['Vuelos nacionales', 'Lodge boutique', 'Tours incluidos', 'Cenas gourmet'],
    precioOriginal: '$1.050',
    precioFinal: '$780',
    descuento: '26% OFF',
    color: '#F4A623',
    destacado: false,
  },
]

export default function Promociones() {
  return (
    <section id="promociones" style={styles.section}>
      <div style={styles.header}>
        <p style={styles.eyebrow}>Ofertas especiales</p>
        <h2 style={styles.title}>Promociones del mes</h2>
        <p style={styles.subtitle}>
          Precios exclusivos por tiempo limitado. ¡No dejes pasar estas oportunidades!
        </p>
      </div>

      <div style={styles.grid}>
        {promos.map((p) => (
          <div key={p.destino} style={{ ...styles.card, ...(p.destacado ? styles.cardDestacado : {}) }}>
            <div style={{ ...styles.cardHeader, background: p.color }}>
              <span style={styles.tag}>{p.tag}</span>
              <span style={styles.descuento}>{p.descuento}</span>
            </div>

            <div style={styles.cardBody}>
              <h3 style={styles.destino}>{p.destino}</h3>
              <p style={styles.duracion}>⏱ {p.duracion}</p>

              <ul style={styles.lista}>
                {p.incluye.map((item) => (
                  <li key={item} style={styles.item}>
                    <span style={styles.check}>✓</span> {item}
                  </li>
                ))}
              </ul>

              <div style={styles.precios}>
                <span style={styles.original}>{p.precioOriginal}</span>
                <span style={styles.final}>{p.precioFinal}</span>
                <span style={styles.porPersona}>por persona</span>
              </div>

              <a href="#contacto" style={{ ...styles.btn, background: p.color }}>
                Quiero este viaje
              </a>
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
    background: '#ffffff',
  },
  header: {
    textAlign: 'center',
    marginBottom: '3.5rem',
  },
  eyebrow: {
    color: '#F4A623',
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
    background: '#F8F4EF',
    borderRadius: '20px',
    overflow: 'hidden',
    boxShadow: '0 2px 20px rgba(0,0,0,0.06)',
  },
  cardDestacado: {
    boxShadow: '0 8px 40px rgba(26,60,94,0.2)',
    transform: 'scale(1.02)',
  },
  cardHeader: {
    padding: '1.2rem 1.5rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tag: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: '0.9rem',
  },
  descuento: {
    background: 'rgba(255,255,255,0.25)',
    color: '#ffffff',
    padding: '0.3rem 0.8rem',
    borderRadius: '999px',
    fontWeight: '800',
    fontSize: '0.85rem',
  },
  cardBody: {
    padding: '1.5rem',
  },
  destino: {
    fontSize: '1.4rem',
    fontWeight: '800',
    color: '#1A3C5E',
    marginBottom: '0.3rem',
  },
  duracion: {
    color: '#6B7280',
    fontSize: '0.9rem',
    marginBottom: '1.2rem',
  },
  lista: {
    listStyle: 'none',
    marginBottom: '1.5rem',
  },
  item: {
    fontSize: '0.9rem',
    color: '#2C2C2C',
    padding: '0.3rem 0',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  check: {
    color: '#4ECDC4',
    fontWeight: '700',
  },
  precios: {
    display: 'flex',
    alignItems: 'baseline',
    gap: '0.5rem',
    marginBottom: '1.5rem',
    flexWrap: 'wrap',
  },
  original: {
    textDecoration: 'line-through',
    color: '#9CA3AF',
    fontSize: '1rem',
  },
  final: {
    fontSize: '1.8rem',
    fontWeight: '800',
    color: '#1A3C5E',
  },
  porPersona: {
    fontSize: '0.8rem',
    color: '#6B7280',
  },
  btn: {
    display: 'block',
    textAlign: 'center',
    color: '#ffffff',
    padding: '0.9rem',
    borderRadius: '12px',
    fontWeight: '700',
    fontSize: '0.95rem',
  },
}
