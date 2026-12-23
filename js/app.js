(() => {
  const lista = document.getElementById('lista');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function pinta(filtro) {
    const juegos = window.JUEGOS.filter(j => filtro === 'todos' || j.modo === filtro);
    lista.innerHTML = juegos.map((j, i) => `${j.aparte && i ? '<hr class="corte" />' : ''}
      <a class="juego${i % 2 ? ' par' : ''} cinta-${esc(j.cinta)}" href="${esc(j.url)}" style="--i:${i}">
        <img class="ico" src="${esc(j.icono)}" alt="" width="72" height="72" loading="lazy" />
        <div class="info">
          <h2>${esc(j.nombre)}</h2>
          <p>${esc(j.desc)}</p>
          <div class="tags">
            <span class="tag">${esc(j.jugadores)} jugadores</span>
            <span class="tag">${esc(j.duracion)}</span>
            <span class="tag">${esc(j.modo)}</span>
          </div>
        </div>
        <span class="jugar" aria-hidden="true">Jugar ›</span>
      </a>`).join('');
  }

  document.querySelector('.filtros').addEventListener('click', e => {
    const b = e.target.closest('.chip');
    if (!b) return;
    document.querySelectorAll('.chip').forEach(c => { c.classList.toggle('on', c === b); c.setAttribute('aria-pressed', c === b); });
    pinta(b.dataset.f);
  });

  pinta('todos');
})();
