import { useState } from 'react'

const destinos = [
  'Patagonia', 'Caribe Colombiano', 'Machu Picchu',
  'Atacama', 'Pantanal', 'Montevideo', 'Otro destino',
]

export default function Contacto() {
  const [form, setForm] = useState({
    nombre: '', email: '', telefono: '', destino: '', mensaje: '',
  })
  const [enviado, setEnviado] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setEnviado(true)
  }

  if (enviado) {
    return (
      <section id="contacto" style={styles.section}>
        <div style={styles.success}>
          <span style={styles.successIcon}>✈️</span>
          <h3 style={styles.successTitle}>¡Mensaje enviado!</h3>
          <p style={styles.successText}>
            Gracias <strong>{form.nombre}</strong>, nos pondremos en contacto a la brevedad para organizar tu viaje a <strong>{form.destino}</strong>.
          </p>
          <button style={styles.resetBtn} onClick={() => { setEnviado(false); setForm({ nombre: '', email: '', telefono: '', destino: '', mensaje: '' }) }}>
            Enviar otro mensaje
          </button>
        </div>
      </section>
    )
  }

  return (
    <section id="contacto" style={styles.section}>
      <div style={styles.container}>
        <div style={styles.info}>
          <p style={styles.eyebrow}>¿Listo para viajar?</p>
          <h2 style={styles.title}>Consultanos sin compromiso</h2>
          <p style={styles.subtitle}>
            Completá el formulario y uno de nuestros asesores de viaje te contactará para armar el paquete ideal para vos.
          </p>
          <div style={styles.contactItems}>
            {[
              { icon: '📧', text: 'hola@nomadaviajes.com' },
              { icon: '📞', text: '+54 11 4000-0000' },
              { icon: '📍', text: 'Buenos Aires, Argentina' },
            ].map((item) => (
              <div key={item.text} style={styles.contactItem}>
                <span>{item.icon}</span>
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.row}>
            <div style={styles.field}>
              <label style={styles.label}>Nombre *</label>
              <input
                name="nombre"
                value={form.nombre}
                onChange={handleChange}
                required
                placeholder="Tu nombre"
                style={styles.input}
              />
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Email *</label>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="tu@email.com"
                style={styles.input}
              />
            </div>
          </div>

          <div style={styles.row}>
            <div style={styles.field}>
              <label style={styles.label}>Teléfono</label>
              <input
                name="telefono"
                value={form.telefono}
                onChange={handleChange}
                placeholder="+54 11 ..."
                style={styles.input}
              />
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Destino de interés *</label>
              <select
                name="destino"
                value={form.destino}
                onChange={handleChange}
                required
                style={styles.input}
              >
                <option value="">Seleccioná un destino</option>
                {destinos.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Mensaje</label>
            <textarea
              name="mensaje"
              value={form.mensaje}
              onChange={handleChange}
              rows={4}
              placeholder="Contanos qué tipo de viaje soñás, cuántas personas viajan, fechas tentativas..."
              style={{ ...styles.input, resize: 'vertical' }}
            />
          </div>

          <button type="submit" style={styles.submit}>
            Enviar consulta ✈️
          </button>
        </form>
      </div>
    </section>
  )
}

const styles = {
  section: {
    padding: '6rem 2rem',
    background: '#F8F4EF',
  },
  container: {
    maxWidth: '1100px',
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: '1fr 1.5fr',
    gap: '4rem',
    alignItems: 'start',
  },
  info: {},
  eyebrow: {
    color: '#4ECDC4',
    letterSpacing: '3px',
    textTransform: 'uppercase',
    fontSize: '0.85rem',
    fontWeight: '600',
    marginBottom: '0.75rem',
  },
  title: {
    fontSize: 'clamp(1.8rem, 3vw, 2.4rem)',
    fontWeight: '800',
    color: '#1A3C5E',
    marginBottom: '1rem',
    lineHeight: '1.2',
  },
  subtitle: {
    color: '#6B7280',
    fontSize: '1rem',
    lineHeight: '1.7',
    marginBottom: '2rem',
  },
  contactItems: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.8rem',
  },
  contactItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.8rem',
    color: '#2C2C2C',
    fontSize: '0.95rem',
  },
  form: {
    background: '#ffffff',
    padding: '2.5rem',
    borderRadius: '20px',
    boxShadow: '0 4px 30px rgba(0,0,0,0.08)',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.2rem',
  },
  row: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '1rem',
  },
  field: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.4rem',
  },
  label: {
    fontSize: '0.85rem',
    fontWeight: '600',
    color: '#1A3C5E',
  },
  input: {
    padding: '0.8rem 1rem',
    borderRadius: '10px',
    border: '1.5px solid #E5E7EB',
    fontSize: '0.95rem',
    color: '#2C2C2C',
    background: '#FAFAFA',
    outline: 'none',
    fontFamily: 'inherit',
    width: '100%',
  },
  submit: {
    background: '#1A3C5E',
    color: '#ffffff',
    padding: '1rem',
    borderRadius: '12px',
    fontWeight: '700',
    fontSize: '1rem',
    marginTop: '0.5rem',
  },
  success: {
    maxWidth: '500px',
    margin: '0 auto',
    textAlign: 'center',
    background: '#ffffff',
    padding: '3rem',
    borderRadius: '20px',
    boxShadow: '0 4px 30px rgba(0,0,0,0.08)',
  },
  successIcon: {
    fontSize: '3.5rem',
    display: 'block',
    marginBottom: '1rem',
  },
  successTitle: {
    fontSize: '1.8rem',
    fontWeight: '800',
    color: '#1A3C5E',
    marginBottom: '1rem',
  },
  successText: {
    color: '#6B7280',
    fontSize: '1rem',
    lineHeight: '1.7',
    marginBottom: '2rem',
  },
  resetBtn: {
    background: '#F4A623',
    color: '#1A3C5E',
    padding: '0.8rem 2rem',
    borderRadius: '999px',
    fontWeight: '700',
    fontSize: '0.95rem',
  },
}
