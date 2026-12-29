// Directorio de juegos. Para añadir uno nuevo: copia un bloque, pon su icono en img/juegos/ y listo.
// jugadores y duracion: texto corto. cinta: color de la cinta adhesiva.
// video: vista previa sin extensión (video/x.mp4 vertical 9:16 sin sonido y video/x.webp de portada). Sin video no sale el botón.
// gesto: cómo se mueve el icono: 'rueda', 'salta', 'colea' o 'balancea'. Sin gesto se queda quieto.
// fondo: color de fondo del icono, para que no asome otro al girar. Va con el gesto 'rueda'.
// aparte: true pone un separador antes del juego.
window.JUEGOS = [
  {
    nombre: 'Pique',
    url: 'https://pique-delta.vercel.app/',
    icono: 'img/juegos/pique.webp',
    gesto: 'colea',
    video: 'video/pique',
    desc: 'Pesca más que nadie y fastidia al resto con hielo, cangrejos y peces globo.',
    jugadores: '2–20',
    duracion: '~2 min',
    cinta: 'verde'
  },
  {
    nombre: 'Sports Roulette',
    url: 'https://sports-roulette.vercel.app/',
    icono: 'img/juegos/sports-roulette.webp',
    gesto: 'rueda',
    fondo: '#ffc63b',
    video: 'video/sports-roulette',
    desc: 'La ruleta elige deporte y rival: bolos, tenis, golf, baloncesto… Tú eliges las rondas y los segundos por ronda.',
    jugadores: '2–20',
    duracion: '~10 min',
    cinta: 'roja'
  },
  {
    nombre: 'Disc Ball',
    url: 'https://disc-ball.vercel.app/',
    icono: 'img/juegos/disc-ball.webp',
    gesto: 'balancea',
    video: 'video/disc-ball',
    desc: 'Golf con frisbis: lanza el disco, gíralo en el aire y mételo en la cesta antes que nadie.',
    jugadores: '2–20',
    duracion: '~8 min',
    cinta: 'amarilla'
  },
  {
    nombre: 'Cubilete',
    url: 'https://cubilete-gamma.vercel.app/',
    icono: 'img/juegos/cubilete.webp',
    gesto: 'rueda',
    fondo: '#eea720',
    video: 'video/cubilete',
    desc: 'Póker de dados: cada uno en su móvil o todos con uno solo, que va de mano en mano.',
    jugadores: '1–20',
    duracion: '~10 min',
    cinta: 'azul'
  },
  {
    nombre: 'El Caballero',
    url: 'https://el-caballero.vercel.app/',
    icono: 'img/juegos/el-caballero.webp',
    gesto: 'salta',
    video: 'video/el-caballero',
    desc: 'Pon los móviles en círculo sobre la mesa: el caballo salta de pantalla en pantalla.',
    jugadores: '2–20',
    duracion: '~10 min',
    cinta: 'amarilla'
  },
  {
    nombre: 'Maleza',
    url: 'https://maleza-alpha.vercel.app/',
    icono: 'img/juegos/maleza.webp',
    gesto: 'balancea',
    video: 'video/maleza',
    desc: 'Sal a la calle, abre cajas por el mapa y reta a los demás a piedra, papel o tijera.',
    jugadores: '2–30',
    duracion: '15–60 min',
    cinta: 'verde'
  },
  {
    nombre: 'Ha habido un asesinato',
    url: 'https://ha-habido-un-asesinato.vercel.app/',
    icono: 'img/juegos/ha-habido-un-asesinato.png',
    gesto: 'balancea',
    video: 'video/ha-habido-un-asesinato',
    desc: 'Cada uno recibe su sobre confidencial. Interroga, sospecha y descubre al asesino.',
    jugadores: '3–8',
    duracion: '~30 min',
    cinta: 'roja',
    aparte: true
  }
];
