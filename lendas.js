/* =========================================================
   LENDAS&MITOS — monta a grade a partir do mitos.js e
   aplica os filtros (nome, região e ordenação).
   Tudo dentro de uma função para não "bater" com as
   variáveis do script.js.
   ========================================================= */
(function () {
  const grade = document.getElementById('grade-lendas');
  const contagem = document.getElementById('contagem');
  const vazio = document.getElementById('vazio');

  const btnFiltro = document.getElementById('filtro-btn');
  const painel = document.getElementById('painel-filtros');
  const campoNome = document.getElementById('f-nome');
  const campoRegiao = document.getElementById('f-regiao');
  const campoOrdem = document.getElementById('f-ordem');
  const campoFav = document.getElementById('f-fav');
  const btnLimpar = document.getElementById('f-limpar');

  // Se faltar algum arquivo, avisa na própria página (em vez de ficar tudo em branco)
  if (typeof MITOS === 'undefined') {
    vazio.textContent = 'Não foi possível carregar a lista de mitos. Verifique se o arquivo mitos.js está na mesma pasta do lendas.html.';
    vazio.hidden = false;
    return;
  }
  if (typeof cardLendaHTML === 'undefined' || typeof ehFavorito === 'undefined') {
    vazio.textContent = 'O script.js está desatualizado: ele precisa ter as funções dos favoritos (cardLendaHTML e ehFavorito).';
    vazio.hidden = false;
    return;
  }

  // Tira acentos e deixa minúsculo: "boitata" encontra "Boitatá"
  const norm = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

  function atualizar() {
    const nome = norm(campoNome.value.trim());
    const regiao = campoRegiao.value;
    const soFavoritos = campoFav ? campoFav.checked : false;   // o checkbox é opcional

    // 1) filtra
    const lista = MITOS.filter(m => {
      const okNome = !nome || norm(`${m.titulo} ${m.nome} ${m.tags}`).includes(nome);
      // mitos de "Todo o Brasil" aparecem em qualquer região escolhida
      const okRegiao = !regiao || m.regioes.includes(regiao) || m.regioes.includes('Todo o Brasil');
      const okFav = !soFavoritos || ehFavorito(m.id);
      return okNome && okRegiao && okFav;
    });

    // 2) ordena (o filter já devolve uma cópia, então pode ordenar direto)
    if (campoOrdem.value === 'az') {
      lista.sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
    } else if (campoOrdem.value === 'popular') {
      lista.sort((a, b) => b.popularidade - a.popularidade);
    }

    // 3) desenha
    grade.innerHTML = lista.map(cardLendaHTML).join('');   // cardLendaHTML vem do script.js
    vazio.hidden = lista.length > 0;
    contagem.textContent = `${lista.length} ${lista.length === 1 ? 'lenda encontrada' : 'lendas encontradas'}`;
  }

  // Abrir / fechar o painel de filtros
  function abrirPainel(abrir) {
    painel.hidden = !abrir;
    btnFiltro.setAttribute('aria-expanded', abrir);
    btnFiltro.setAttribute('aria-label', abrir ? 'Fechar filtros' : 'Abrir filtros');
    if (abrir) campoNome.focus();
  }

  btnFiltro.onclick = () => abrirPainel(painel.hidden);
  painel.onkeydown = e => {
    if (e.key === 'Escape') { abrirPainel(false); btnFiltro.focus(); }
  };

  campoNome.oninput = atualizar;
  campoRegiao.onchange = atualizar;
  campoOrdem.onchange = atualizar;
  if (campoFav) campoFav.onchange = atualizar;

  // se tirar um coração com o filtro "só favoritos" ligado, o card some da grade
  document.addEventListener('favoritos:mudou', () => { if (campoFav && campoFav.checked) atualizar(); });

  btnLimpar.onclick = () => {
    campoNome.value = '';
    campoRegiao.value = '';
    campoOrdem.value = 'padrao';
    if (campoFav) campoFav.checked = false;
    atualizar();
  };

  atualizar();
})();