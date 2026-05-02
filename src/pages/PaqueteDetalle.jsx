import { useParams, Link } from 'react-router-dom'
import { useState } from 'react'
import { getPaqueteBySlug } from '../data/paquetes'

export default function PaqueteDetalle() {
  const { slug } = useParams()
  const paquete = getPaqueteBySlug(slug)
  const [imgError, setImgError] = useState({})

  if (!paquete) {
    return (
      <div style={styles.notFound}>
        <h2>Destino no encontrado</h2>
        <Link to="/" style={styles.backLink}>← Volver al inicio</Link>
      </div>
    )
  }

  const { nombre, pais, tagline, descripcion, imagenHero, galeria, duracion, precios, paquetes, color } = paquete

  return (
    <div>
      {/* Hero */}
      <div style={{ ...styles.hero, backgroundImage: `url(${imagenHero})` }}>
        <div style={styles.heroOverlay} />
        <div style={styles.heroContent}>
          <Link to="/" style={styles.backBtn}>← Volver</Link>
          <p style={styles.heroPais}>{pais}</p>
          <h1 style={styles.heroTitle}>{nombre}</h1>
          <p style={styles.heroTagline}>{tagline}</p>
          <div style={styles.heroBadge}>⏱ {duracion}</div>
        </div>
      </div>

      {/* Descripción + Galería */}
      <section style={styles.section}>
        <div style={styles.container}>
          <div style={styles.infoRow}>
            <div style={styles.descripcionBox}>
              <h2 style={{ ...styles.sectionTitle, color }}>Sobre este destino</h2>
              <p style={styles.descripcion}>{descripcion}</p>
            </div>
            <div style={styles.galeria}>
              {galeria.map((url, i) => (
                <img
                  key={i}
                  src={imgError[i] ? `https://picsum.photos/seed/${slug}${i}/400/300` : url}
                  alt={`${nombre} ${i + 1}`}
                  style={styles.galeriaImg}
                  onError={() => setImgError((prev) => ({ ...prev, [i]: true }))}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Precios */}
      <section style={{ ...styles.section, background: '#F8F4EF' }}>
        <div style={styles.container}>
          <h2 style={styles.centerTitle}>Tarifas</h2>
          <p style={styles.centerSubtitle}>Grupo familiar: 2 adultos + 2 menores</p>
          <div style={styles.preciosGrid}>
            {[
              { tipo: 'Por persona', key: 'persona', icon: '🧍' },
              { tipo: 'Grupo familiar', key: 'familia', icon: '👨‍👩‍👧‍👦' },
            ].map(({ tipo, key, icon }) => (
              <div key={key} style={styles.precioCard}>
                <div style={{ ...styles.precioHeader, background: color }}>
                  <span style={styles.precioIcon}>{icon}</span>
                  <span style={styles.precioTipo}>{tipo}</span>
                </div>
                <div style={styles.precioBody}>
                  <div style={styles.precioFila}>
                    <span style={styles.precioNombre}>Paquete Básico</span>
                    <span style={styles.precioValor}>USD {precios[key].basico.toLocaleString()}</span>
                  </div>
                  <div style={styles.precioFila}>
                    <span style={styles.precioNombre}>Paquete Completo</span>
                    <span style={{ ...styles.precioValor, color }}>USD {precios[key].completo.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Qué incluye */}
      <section style={styles.section}>
        <div style={styles.container}>
          <h2 style={styles.centerTitle}>¿Qué incluye cada paquete?</h2>
          <div style={styles.paquetesGrid}>
            {[
              { data: paquetes.basico, accent: '#6B7280' },
              { data: paquetes.completo, accent: color },
            ].map(({ data, accent }) => (
              <div key={data.nombre} style={{ ...styles.paqueteCard, borderTop: `4px solid ${accent}` }}>
                <h3 style={{ ...styles.paqueteNombre, color: accent }}>{data.nombre}</h3>
                <ul style={styles.incluyeLista}>
                  {data.incluye.map((item) => (
                    <li key={item} style={styles.incluyeItem}>
                      <span style={{ ...styles.incluyeCheck, color: accent }}>✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/#contacto"
                  style={{ ...styles.reservarBtn, background: accent === '#6B7280' ? '#1A3C5E' : color }}
                >
                  Reservar {data.nombre}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section style={{ ...styles.ctaSection, background: color }}>
        <div style={styles.ctaContent}>
          <h2 style={styles.ctaTitle}>¿Listo para vivir {nombre}?</h2>
          <p style={styles.ctaSubtitle}>Consultanos sin compromiso y armamos el paquete ideal para vos.</p>
          <Link to="/#contacto" style={styles.ctaBtn}>Quiero reservar ahora</Link>
        </div>
      </section>

      {/* Footer mini */}
      <div style={styles.footerMini}>
        <Link to="/" style={styles.footerLink}>← Volver a todos los destinos</Link>
        <span style={styles.footerCopy}>© 2026 Nomada Viajes</span>
      </div>
    </div>
  )
}

const styles = {
  hero: {
    position: 'relative',
    height: '70vh',
    minHeight: '500px',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    display: 'flex',
    alignItems: 'flex-end',
  },
  heroOverlay: {
    position: 'absolute',
    inset: 0,
    background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.2) 60%, transparent 100%)',
  },
  heroContent: {
    position: 'relative',
    padding: '3rem 2rem',
    maxWidth: '900px',
    width: '100%',
    margin: '0 auto',
  },
  backBtn: {
    display: 'inline-block',
    color: 'rgba(255,255,255,0.8)',
    fontSize: '0.9rem',
    marginBottom: '1rem',
    background: 'rgba(255,255,255,0.15)',
    padding: '0.4rem 1rem',
    borderRadius: '999px',
    backdropFilter: 'blur(4px)',
  },
  heroPais: {
    color: '#F4A623',
    fontWeight: '600',
    fontSize: '0.9rem',
    letterSpacing: '2px',
    textTransform: 'uppercase',
    marginBottom: '0.5rem',
  },
  heroTitle: {
    color: '#ffffff',
    fontSize: 'clamp(2.5rem, 6vw, 4rem)',
    fontWeight: '800',
    lineHeight: '1.1',
    marginBottom: '0.75rem',
  },
  heroTagline: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: '1.1rem',
    marginBottom: '1rem',
  },
  heroBadge: {
    display: 'inline-block',
    background: 'rgba(255,255,255,0.15)',
    color: '#ffffff',
    padding: '0.4rem 1rem',
    borderRadius: '999px',
    fontSize: '0.9rem',
    backdropFilter: 'blur(4px)',
  },
  section: {
    padding: '5rem 2rem',
    background: '#ffffff',
  },
  container: {
    maxWidth: '1100px',
    margin: '0 auto',
  },
  infoRow: {
    display: 'grid',
    gridTemplateColumns: '1fr 1.2fr',
    gap: '3rem',
    alignItems: 'start',
  },
  descripcionBox: {},
  sectionTitle: {
    fontSize: '1.8rem',
    fontWeight: '800',
    marginBottom: '1rem',
  },
  descripcion: {
    color: '#6B7280',
    fontSize: '1.05rem',
    lineHeight: '1.8',
  },
  galeria: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gridTemplateRows: 'auto auto',
    gap: '0.75rem',
  },
  galeriaImg: {
    width: '100%',
    height: '180px',
    objectFit: 'cover',
    borderRadius: '12px',
  },
  centerTitle: {
    fontSize: 'clamp(1.6rem, 3vw, 2.2rem)',
    fontWeight: '800',
    color: '#1A3C5E',
    textAlign: 'center',
    marginBottom: '0.5rem',
  },
  centerSubtitle: {
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: '2.5rem',
  },
  preciosGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '1.5rem',
    maxWidth: '700px',
    margin: '0 auto',
  },
  precioCard: {
    borderRadius: '16px',
    overflow: 'hidden',
    boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
    background: '#ffffff',
  },
  precioHeader: {
    padding: '1.2rem 1.5rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
  },
  precioIcon: {
    fontSize: '1.5rem',
  },
  precioTipo: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: '1rem',
  },
  precioBody: {
    padding: '1.5rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  precioFila: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: '0.75rem',
    borderBottom: '1px solid #F3F4F6',
  },
  precioNombre: {
    color: '#6B7280',
    fontSize: '0.9rem',
  },
  precioValor: {
    color: '#1A3C5E',
    fontWeight: '800',
    fontSize: '1.2rem',
  },
  paquetesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '1.5rem',
    marginTop: '2.5rem',
  },
  paqueteCard: {
    background: '#F8F4EF',
    borderRadius: '16px',
    padding: '2rem',
    boxShadow: '0 2px 16px rgba(0,0,0,0.06)',
  },
  paqueteNombre: {
    fontSize: '1.3rem',
    fontWeight: '800',
    marginBottom: '1.5rem',
  },
  incluyeLista: {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
    marginBottom: '2rem',
  },
  incluyeItem: {
    display: 'flex',
    gap: '0.75rem',
    fontSize: '0.92rem',
    color: '#2C2C2C',
    lineHeight: '1.5',
  },
  incluyeCheck: {
    fontWeight: '700',
    flexShrink: 0,
    marginTop: '2px',
  },
  reservarBtn: {
    display: 'block',
    textAlign: 'center',
    color: '#ffffff',
    padding: '0.9rem',
    borderRadius: '12px',
    fontWeight: '700',
    fontSize: '0.95rem',
  },
  ctaSection: {
    padding: '5rem 2rem',
    textAlign: 'center',
  },
  ctaContent: {
    maxWidth: '600px',
    margin: '0 auto',
  },
  ctaTitle: {
    color: '#ffffff',
    fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
    fontWeight: '800',
    marginBottom: '1rem',
  },
  ctaSubtitle: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: '1.05rem',
    marginBottom: '2rem',
  },
  ctaBtn: {
    display: 'inline-block',
    background: '#ffffff',
    color: '#1A3C5E',
    padding: '1rem 2.5rem',
    borderRadius: '999px',
    fontWeight: '800',
    fontSize: '1rem',
  },
  footerMini: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1.5rem 2rem',
    background: '#0d2137',
    flexWrap: 'wrap',
    gap: '1rem',
  },
  footerLink: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: '0.9rem',
  },
  footerCopy: {
    color: 'rgba(255,255,255,0.3)',
    fontSize: '0.85rem',
  },
  notFound: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '1rem',
  },
  backLink: {
    color: '#1A3C5E',
    fontWeight: '600',
  },
}
