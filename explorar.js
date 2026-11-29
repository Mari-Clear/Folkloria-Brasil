/* =========================================================
   EXPLORAR — clicou numa região (no mapa ou na legenda),
   mostra os mitos dela a partir da lista do mitos.js.
   ========================================================= */
(function () {
  const mapa = document.getElementById('mapa');
  const regioes = Array.from(mapa.querySelectorAll('.regiao'));       // formas do mapa
  const botoes = Array.from(document.querySelectorAll('.leg-btn'));   // legenda (acessível)
  const resultado = document.getElementById('resultado');

  // Se o mitos.js não foi encontrado, avisa na página em vez de ficar em branco
  if (typeof MITOS === 'undefined') {
    resultado.innerHTML = '<p class="resultado-vazio">Não foi possível carregar a lista de mitos. Verifique se o arquivo mitos.js está na mesma pasta do explorar.html.</p>';
    return;
  }

  // Mitos de "Todo o Brasil" aparecem em qualquer região escolhida
  const mitosDa = regiao =>
    MITOS.filter(m => m.regioes.includes(regiao) || m.regioes.includes('Todo o Brasil'));

  // Uma linha da lista: ícone + nome (link) + selo quando é de todo o país
  const itemHTML = m => `
    <li>
      <a href="${RAIZ}${m.url}">
        <i class="fa-solid ${m.icone || 'fa-book-open'}" aria-hidden="true"></i>
        <span>${m.titulo}</span>
      </a>
      ${m.regioes.includes('Todo o Brasil') ? '<small>Todo o Brasil</small>' : ''}
      ${botaoFavHTML(m)}
    </li>`;

  function selecionar(regiao) {
    // destaca a região no mapa (e atenua as outras) e marca o botão da legenda
    regioes.forEach(r => r.classList.toggle('is-selected', r.dataset.regiao === regiao));
    botoes.forEach(b => b.setAttribute('aria-pressed', b.dataset.regiao === regiao));
    mapa.classList.add('tem-selecao');

    const lista = mitosDa(regiao);

    resultado.innerHTML = `
      <h2>Mitos da região ${regiao}</h2>
      ${lista.length
        ? `<p class="contagem-regiao">${lista.length} ${lista.length === 1 ? 'mito encontrado' : 'mitos encontrados'}</p>
           <ul class="lista-mitos">${lista.map(itemHTML).join('')}</ul>`
        : '<p class="resultado-vazio">Ainda não há lendas cadastradas para esta região. O acervo cresce aos poucos!</p>'}`;
  }

  // Clique no mapa e clique na legenda fazem a mesma coisa
  regioes.forEach(r => { r.onclick = () => selecionar(r.dataset.regiao); });
  botoes.forEach(b => { b.onclick = () => selecionar(b.dataset.regiao); });

  // Passar o mouse (ou focar) na legenda acende a região correspondente no mapa
  function brilhar(regiao, ligar) {
    regioes.forEach(r => {
      if (r.dataset.regiao === regiao) r.classList.toggle('is-hover', ligar);
    });
  }
  botoes.forEach(b => {
    const nome = b.dataset.regiao;
    b.onmouseenter = b.onfocus = () => brilhar(nome, true);
    b.onmouseleave = b.onblur = () => brilhar(nome, false);
  });
})();