// Directorio de juegos. Para añadir uno nuevo: copia un bloque, pon su icono en img/juegos/ y listo.
// jugadores y duracion: texto corto. cinta: color de la cinta adhesiva.
// banner: clip de la tarjeta, sin extensión (video/banner/x.mp4 apaisado 2:1, 800×400, sin sonido, y video/banner/x.webp de portada).
// desc: no se ve; la leen los lectores de pantalla como descripción del banner.
// gesto: cómo se mueve el icono: 'rueda', 'salta', 'colea' o 'balancea'. Sin gesto se queda quieto.
// fondo: color de fondo del icono, para que no asome otro al girar. Va con el gesto 'rueda'.
// oculto: true lo quita de la lista sin borrarlo (quítalo también del <noscript> y la descripción de index.html).
window.JUEGOS = [
  {
    nombre: 'Sports Roulette',
    url: 'https://sportsroulette.fun/',
    icono: 'img/juegos/sports-roulette.webp',
    gesto: 'rueda',
    fondo: '#ffc63b',
    banner: 'video/banner/sports-roulette',
    desc: 'La ruleta elige deporte y rival: bolos, tenis, golf, baloncesto… Tú eliges las rondas y los segundos por ronda.',
    jugadores: '2–20',
    duracion: '10 min',
    cinta: 'roja'
  },
  {
    nombre: 'Ha habido un asesinato',
    url: 'https://asesinato.casa/',
    icono: 'img/juegos/ha-habido-un-asesinato.png',
    gesto: 'balancea',
    banner: 'video/banner/ha-habido-un-asesinato',
    desc: 'Cada uno recibe su sobre confidencial. Interroga, sospecha y descubre al asesino.',
    jugadores: '3–8',
    duracion: '30 min',
    cinta: 'morada'
  },
  {
    nombre: 'Pique',
    url: 'https://pique-delta.vercel.app/',
    icono: 'img/juegos/pique.webp',
    gesto: 'colea',
    banner: 'video/banner/pique',
    desc: 'Pesca más que nadie y fastidia al resto con hielo, cangrejos y peces globo.',
    jugadores: '2–20',
    duracion: '2 min',
    cinta: 'verde'
  },
  {
    nombre: 'Disc Ball',
    url: 'https://disc-ball.vercel.app/',
    icono: 'img/juegos/disc-ball.webp',
    gesto: 'balancea',
    banner: 'video/banner/disc-ball',
    desc: 'Golf con frisbis: lanza el disco, gíralo en el aire y mételo en la cesta antes que nadie.',
    jugadores: '2–20',
    duracion: '8 min',
    cinta: 'amarilla'
  },
  {
    nombre: 'Cubilete',
    url: 'https://cubilete-gamma.vercel.app/',
    icono: 'img/juegos/cubilete.webp',
    gesto: 'rueda',
    fondo: '#eea720',
    banner: 'video/banner/cubilete',
    desc: 'Póker de dados: cada uno en su móvil o todos con uno solo, que va de mano en mano.',
    jugadores: '1–20',
    duracion: '5 min',
    cinta: 'azul'
  },
  {
    oculto: true,
    nombre: 'El Caballero',
    url: 'https://caballero.quest/',
    icono: 'img/juegos/el-caballero.webp',
    gesto: 'salta',
    desc: 'Pon los móviles en círculo sobre la mesa: el caballo salta de pantalla en pantalla.',
    jugadores: '2–20',
    duracion: '10 min',
    cinta: 'amarilla'
  },
  {
    oculto: true,
    nombre: 'Maleza',
    url: 'https://maleza-alpha.vercel.app/',
    icono: 'img/juegos/maleza.webp',
    gesto: 'balancea',
    desc: 'Sal a la calle, abre cajas por el mapa y reta a los demás a piedra, papel o tijera.',
    jugadores: '2–30',
    duracion: '15–60 min',
    cinta: 'verde'
  }
];
