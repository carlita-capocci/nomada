export const paquetes = [
  {
    slug: 'patagonia',
    nombre: 'Patagonia',
    pais: 'Argentina',
    emoji: '🏔️',
    color: '#1A3C5E',
    tagline: 'Glaciares, montañas y silencio eterno',
    descripcion:
      'La Patagonia es uno de los destinos más impresionantes del mundo. Glaciares que crujen, lagos de un azul imposible y montañas que desafían el cielo. Un viaje que cambia la perspectiva de todo.',
    imagenHero:
      'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1400&auto=format&fit=crop',
    galeria: [
      'https://images.unsplash.com/photo-1531761535209-180857e963b9?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1516912481808-3406841bd33c?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&auto=format&fit=crop',
    ],
    duracion: '8 días / 7 noches',
    precios: {
      persona: { basico: 1200, completo: 1580 },
      familia: { basico: 3600, completo: 4500 },
    },
    paquetes: {
      basico: {
        nombre: 'Paquete Básico',
        incluye: [
          'Vuelos ida y vuelta (Buenos Aires ↔ Calafate)',
          'Hotel 4 estrellas (7 noches)',
          'Desayuno incluido todos los días',
          'Traslados aeropuerto',
          'Seguro de viaje básico',
        ],
      },
      completo: {
        nombre: 'Paquete Completo',
        incluye: [
          'Todo lo del paquete básico',
          'Media pensión (desayuno + cena)',
          'Excursión al Glaciar Perito Moreno',
          'Navegación por los glaciares',
          'Tour Torres del Paine (Chile)',
          'Guía bilingüe durante todo el viaje',
          'Seguro de viaje premium',
        ],
      },
    },
  },
  {
    slug: 'caribe',
    nombre: 'Caribe Colombiano',
    pais: 'Colombia',
    emoji: '🏖️',
    color: '#4ECDC4',
    tagline: 'Arenas blancas, aguas turquesas y vida vibrante',
    descripcion:
      'Cartagena de Indias y las Islas del Rosario te esperan con una mezcla explosiva de historia colonial, playas paradisíacas y una gastronomía que no olvidarás. El Caribe en todo su esplendor.',
    imagenHero:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1400&auto=format&fit=crop',
    galeria: [
      'https://images.unsplash.com/photo-1519046904884-53103b34b206?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1586861203927-800a5acdda4d?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1473116763249-2faaef81ccda?w=800&auto=format&fit=crop',
    ],
    duracion: '6 días / 5 noches',
    precios: {
      persona: { basico: 890, completo: 1150 },
      familia: { basico: 2800, completo: 3500 },
    },
    paquetes: {
      basico: {
        nombre: 'Paquete Básico',
        incluye: [
          'Vuelos ida y vuelta',
          'Hotel frente al mar (5 noches)',
          'Desayuno incluido',
          'Traslados aeropuerto',
          'City tour Cartagena amurallada',
          'Seguro de viaje básico',
        ],
      },
      completo: {
        nombre: 'Paquete Completo',
        incluye: [
          'Todo lo del paquete básico',
          'Media pensión (desayuno + cena)',
          'Excursión Islas del Rosario con snorkeling',
          'Paseo en bote al atardecer',
          'Clase de cocina caribeña',
          'Acceso a spa del hotel',
          'Seguro de viaje premium',
        ],
      },
    },
  },
  {
    slug: 'machu-picchu',
    nombre: 'Machu Picchu',
    pais: 'Perú',
    emoji: '🌿',
    color: '#2E7D32',
    tagline: 'La ciudad perdida de los Incas entre las nubes',
    descripcion:
      'Machu Picchu es una de las maravillas del mundo moderno. Construida por los Incas en el siglo XV, esta ciudadela de piedra entre los Andes peruanos es un viaje al corazón de una civilización extraordinaria.',
    imagenHero:
      'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=1400&auto=format&fit=crop',
    galeria: [
      'https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1580619305218-8423a7ef79b4?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1563208723-5c0b6f1d4e8a?w=800&auto=format&fit=crop',
    ],
    duracion: '7 días / 6 noches',
    precios: {
      persona: { basico: 1050, completo: 1380 },
      familia: { basico: 3200, completo: 4100 },
    },
    paquetes: {
      basico: {
        nombre: 'Paquete Básico',
        incluye: [
          'Vuelos ida y vuelta (vía Lima)',
          'Hotel en Cusco (3 noches) + Aguas Calientes (2 noches)',
          'Desayuno incluido',
          'Tren a Aguas Calientes',
          'Bus a la ciudadela',
          'Entrada a Machu Picchu',
          'Traslados y seguro de viaje',
        ],
      },
      completo: {
        nombre: 'Paquete Completo',
        incluye: [
          'Todo lo del paquete básico',
          'Media pensión (desayuno + cena)',
          'Tour Camino Inca (1 día)',
          'Visita Valle Sagrado',
          'Tour ciudad de Cusco con guía',
          'Ceremonia andina tradicional',
          'Guía arqueólogo certificado',
          'Seguro de viaje premium + asistencia altitud',
        ],
      },
    },
  },
  {
    slug: 'atacama',
    nombre: 'Atacama',
    pais: 'Chile',
    emoji: '🌌',
    color: '#6A1B9A',
    tagline: 'El desierto más árido y el cielo más estrellado',
    descripcion:
      'El Desierto de Atacama es una experiencia de otro planeta. Durante el día, géiseres, lagunas de colores y salares infinitos. De noche, el cielo despejado más increíble del planeta, con la Vía Láctea al alcance de la mano.',
    imagenHero:
      'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=1400&auto=format&fit=crop',
    galeria: [
      'https://images.unsplash.com/photo-1572276596237-5db2c3e16c5d?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1504701954957-2010ec3bcec1?w=800&auto=format&fit=crop',
    ],
    duracion: '5 días / 4 noches',
    precios: {
      persona: { basico: 780, completo: 1050 },
      familia: { basico: 2400, completo: 3100 },
    },
    paquetes: {
      basico: {
        nombre: 'Paquete Básico',
        incluye: [
          'Vuelos ida y vuelta (vía Santiago o Calama)',
          'Lodge boutique en San Pedro (4 noches)',
          'Desayuno incluido',
          'Traslados aeropuerto',
          'Tour Valle de la Luna',
          'Seguro de viaje básico',
        ],
      },
      completo: {
        nombre: 'Paquete Completo',
        incluye: [
          'Todo lo del paquete básico',
          'Media pensión (desayuno + cena gourmet)',
          'Tour astronómico nocturno con telescopio',
          'Géiseres del Tatio al amanecer',
          'Lagunas Altiplánicas y flamencos',
          'Salar de Atacama en 4x4',
          'Guía especializado en astronomía',
          'Seguro de viaje premium',
        ],
      },
    },
  },
  {
    slug: 'pantanal',
    nombre: 'Pantanal',
    pais: 'Brasil',
    emoji: '🐆',
    color: '#E65100',
    tagline: 'El humedal más grande del mundo y su fauna salvaje',
    descripcion:
      'El Pantanal es el mayor humedal tropical del planeta y el mejor lugar del mundo para ver jaguares en estado salvaje. Caimanes, capibara, tucanes y cientos de especies en un ecosistema único e irrepetible.',
    imagenHero:
      'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=1400&auto=format&fit=crop',
    galeria: [
      'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1511525720014-4fe8af25c03a?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800&auto=format&fit=crop',
    ],
    duracion: '6 días / 5 noches',
    precios: {
      persona: { basico: 960, completo: 1280 },
      familia: { basico: 2900, completo: 3800 },
    },
    paquetes: {
      basico: {
        nombre: 'Paquete Básico',
        incluye: [
          'Vuelos ida y vuelta (vía São Paulo o Campo Grande)',
          'Lodge en pleno Pantanal (5 noches)',
          'Pensión completa (desayuno + almuerzo + cena)',
          'Safari fotográfico en 4x4',
          'Navegación por los ríos',
          'Seguro de viaje básico',
        ],
      },
      completo: {
        nombre: 'Paquete Completo',
        incluye: [
          'Todo lo del paquete básico',
          'Búsqueda guiada de jaguares (3 salidas)',
          'Observación de aves con ornitólogo',
          'Pesca deportiva de pirañas',
          'Safari nocturno',
          'Kayak por los canales',
          'Guía naturalista bilingüe',
          'Seguro de viaje premium con cobertura fauna',
        ],
      },
    },
  },
  {
    slug: 'montevideo',
    nombre: 'Montevideo',
    pais: 'Uruguay',
    emoji: '🌊',
    color: '#0277BD',
    tagline: 'La ciudad más tranquila y sabrosa del Río de la Plata',
    descripcion:
      'Montevideo combina la tranquilidad de una ciudad pequeña con la cultura y gastronomía de una capital cosmopolita. La Rambla, el Mercado del Puerto, Punta del Este a 130 km y la mejor carne del mundo te esperan.',
    imagenHero:
      'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=1400&auto=format&fit=crop',
    galeria: [
      'https://images.unsplash.com/photo-1567956040891-6aeca4c8e477?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1504019347908-b45f9b0b8dd5?w=800&auto=format&fit=crop',
    ],
    duracion: '5 días / 4 noches',
    precios: {
      persona: { basico: 620, completo: 850 },
      familia: { basico: 1900, completo: 2600 },
    },
    paquetes: {
      basico: {
        nombre: 'Paquete Básico',
        incluye: [
          'Vuelos ida y vuelta o traslado en ferry/bus',
          'Hotel boutique en Ciudad Vieja (4 noches)',
          'Desayuno incluido',
          'Traslados aeropuerto',
          'City tour por la Rambla y Ciudad Vieja',
          'Seguro de viaje básico',
        ],
      },
      completo: {
        nombre: 'Paquete Completo',
        incluye: [
          'Todo lo del paquete básico',
          'Media pensión (desayuno + cena)',
          'Excursión a Punta del Este con guía',
          'Asado en estancia tradicional uruguaya',
          'Visita a bodega con degustación de vinos Tannat',
          'Entrada al Mercado del Puerto con almuerzo',
          'Seguro de viaje premium',
        ],
      },
    },
  },
]

export function getPaqueteBySlug(slug) {
  return paquetes.find((p) => p.slug === slug)
}
