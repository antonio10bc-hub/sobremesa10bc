// Directorio de juegos. Para añadir uno nuevo: copia un bloque, pon su icono en img/juegos/ y listo.
// jugadores y duracion: texto corto. modo: 'Un móvil' o 'Varios móviles'. cinta: color de la cinta adhesiva.
// video: vista previa sin extensión (video/x.mp4 vertical 9:16 sin sonido y video/x.webp de portada). Sin video no sale el botón.
// gesto: cómo se mueve el icono: 'rueda', 'salta', 'colea' o 'balancea'. Sin gesto se queda quieto.
// fondo: color de fondo del icono, para que no asome otro al girar. Va con el gesto 'rueda'.
// aparte: true pone un separador antes del juego.
window.JUEGOS = [
  {
    nombre: 'Pique',
    url: 'https://pique-delta.vercel.app/',
    icono: 'img/juegos/pique.png',
    gesto: 'colea',
    video: 'video/pique',
    desc: 'Pesca más que nadie y fastidia al resto con hielo, cangrejos y peces globo.',
    jugadores: '2–10',
    duracion: '~2 min',
    modo: 'Varios móviles',
    cinta: 'verde'
  },
  {
    nombre: 'Sports Roulette',
    url: 'https://sports-roulette.vercel.app/',
    icono: 'img/juegos/sports-roulette.png',
    gesto: 'rueda',
    fondo: '#ffc83a',
    video: 'video/sports-roulette',
    desc: 'La ruleta elige deporte y rival: bolos, tenis, golf, baloncesto… Tú eliges las rondas y los segundos por ronda.',
    jugadores: '2–10',
    duracion: '~10 min',
    modo: 'Varios móviles',
    cinta: 'roja'
  },
  {
    nombre: 'El Caballero',
    url: 'https://el-caballero.vercel.app/',
    icono: 'img/juegos/el-caballero.png',
    gesto: 'salta',
    video: 'video/el-caballero',
    desc: 'Pon los móviles en círculo sobre la mesa: el caballo salta de pantalla en pantalla.',
    jugadores: '2–10',
    duracion: '~10 min',
    modo: 'Varios móviles',
    cinta: 'amarilla'
  },
  {
    nombre: 'Cubilete',
    url: 'https://cubilete-gamma.vercel.app/',
    icono: 'img/juegos/cubilete.png',
    gesto: 'rueda',
    fondo: '#2f6a40',
    video: 'video/cubilete',
    desc: 'Póker de dados en un solo móvil que se va pasando de mano en mano.',
    jugadores: '1–8',
    duracion: '~10 min',
    modo: 'Un móvil',
    cinta: 'azul'
  },
  {
    nombre: 'Maleza',
    url: 'https://maleza-alpha.vercel.app/',
    icono: 'img/juegos/maleza.png',
    gesto: 'balancea',
    video: 'video/maleza',
    desc: 'Sal a la calle, abre cajas por el mapa y reta a los demás a piedra, papel o tijera.',
    jugadores: '2–20',
    duracion: '15–60 min',
    modo: 'Varios móviles',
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
    modo: 'Varios móviles',
    cinta: 'roja',
    aparte: true
  }
];
