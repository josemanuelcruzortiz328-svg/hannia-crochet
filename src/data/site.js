// ------------------------------------------------------------------
// Contenido del sitio. Para tus fotos: súbelas a /public/fotos/ y
// cambia px(...) por rutas como '/fotos/mi-osito.jpg'.
// ------------------------------------------------------------------
const BASE = 'https://images.pexels.com/photos'
export const px = (id, w = 900, h = 1100) =>
  `${BASE}/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${w}&h=${h}`

export const brand = {
  name: 'Hannia',
  whatsapp: 'https://wa.me/5210000000000',
  whatsappMsg: 'https://wa.me/5210000000000?text=Hola%20Hannia,%20quiero%20un%20pedido%20personalizado',
  instagram: '#',
  tiktok: '#',
  email: 'hola@hannia.crochet',
}

export const routes = [
  { to: '/', label: 'Inicio' },
  { to: '/catalogo', label: 'Catálogo' },
  { to: '/galeria', label: 'Galería' },
  { to: '/taller', label: 'Taller' },
  { to: '/contacto', label: 'Contacto' },
]

export const marquee = ['Amigurumis', 'Ramos eternos', 'Llaveros', 'Hecho a mano', '100% algodón', 'Piezas únicas']

export const categories = ['Todo', 'Amigurumis', 'Ramos', 'Llaveros']

export const pieces = [
  { name: 'Osita Primavera', cat: 'Amigurumis', price: '$520', img: px(12109904, 900, 1120) },
  { name: 'Conejos en pareja', cat: 'Amigurumis', price: '$640', img: px(17758247, 900, 1120) },
  { name: 'Trío de llamas', cat: 'Amigurumis', price: '$580', img: px(6694284, 900, 900) },
  { name: 'Unicornio pastel', cat: 'Amigurumis', price: '$490', img: px(22729433, 900, 1120) },
  { name: 'Ramo de orquídeas', cat: 'Ramos', price: '$760', img: px(16228902, 900, 1120) },
  { name: 'Ramo mimosa', cat: 'Ramos', price: '$690', img: px(16178785, 900, 1120) },
  { name: 'Gatito llavero', cat: 'Llaveros', price: '$180', img: px(33480808, 900, 900) },
  { name: 'Perrito de suéter', cat: 'Amigurumis', price: '$540', img: px(36795025, 900, 1120) },
  { name: 'Osos con bufanda', cat: 'Amigurumis', price: '$620', img: px(16228973, 900, 900) },
  { name: 'Zorro y tigre', cat: 'Amigurumis', price: '$700', img: px(10585164, 900, 900) },
  { name: 'Osita de domingo', cat: 'Amigurumis', price: '$560', img: px(10585158, 900, 1120) },
  { name: 'Corazón llavero', cat: 'Llaveros', price: '$160', img: px(31454485, 900, 900) },
]

export const galleryImgs = [
  px(17758247, 700, 880), px(6694284, 760, 760), px(22729433, 700, 880), px(16228902, 700, 900),
  px(10585164, 760, 760), px(16178785, 700, 880), px(12109904, 700, 900), px(10838931, 820, 620),
  px(33480808, 720, 720), px(17864124, 760, 760), px(36795025, 700, 880), px(10585158, 720, 720),
]

export const steps = [
  { k: 'Idea', title: 'Conversamos tu idea', text: 'Me cuentas qué te imaginas —un personaje, tu mascota, un recuerdo— y definimos colores, tamaño y detalles.' },
  { k: 'Hilo', title: 'Elijo los hilos', text: 'Selecciono algodón premium en los tonos exactos. El hilo correcto es lo que hace que una figura dure décadas.' },
  { k: 'Puntada', title: 'Tejo a mano', text: 'Cada vuelta se cuenta a mano, sin prisas, cuidando la tensión para que la forma quede perfecta.' },
  { k: 'Alma', title: 'Le doy vida', text: 'Ojitos, mejillas, texturas y el toque final. La reviso, la empaco con cariño y sale rumbo a ti.' },
]

export const testimonials = [
  { quote: 'Le pedí un amigurumi de mi perrita y quedó idéntico. Lloré de la emoción.', name: 'Mariana G.', city: 'Guadalajara' },
  { quote: 'El ramo de flores fue mi regalo de aniversario. Cero se marchita y todos preguntan por él.', name: 'Diego R.', city: 'CDMX' },
  { quote: 'La calidad del hilo y los acabados son de otro nivel. Ya voy por mi tercer pedido.', name: 'Paola M.', city: 'Monterrey' },
]
