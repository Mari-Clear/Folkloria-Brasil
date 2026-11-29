/* =========================================================
   FAVORITOS — mostra as lendas marcadas com o coração.
   A lista vem do localStorage (funções do script.js).
   ========================================================= */
(function () {
  const grade = document.getElementById('grade-fav');
  const vazio = document.getElementById('fav-vazio');
  const contagem = document.getElementById('fav-contagem');
  const btnLimpar = document.getElementById('fav-limpar');
  const titulo = document.getElementById('fav-titulo');

  if (typeof MITOS === 'undefined') {
    vazio.hidden = false;
    vazio.querySelector('h2').textContent = 'Não foi possível carregar a lista de mitos';
    vazio.querySelector('p').textContent = 'Verifique se o arquivo mitos.js está na mesma pasta do favoritos.html.';
    return;
  }

  function desenhar() {
    const lista = MITOS.filter(m => ehFavorito(m.id));

    grade.innerHTML = lista.map(cardLendaHTML).join('');
    vazio.hidden = lista.length > 0;
    btnLimpar.hidden = lista.length === 0;
    contagem.textContent = lista.length
      ? `${lista.length} ${lista.length === 1 ? 'lenda favorita' : 'lendas favoritas'}`
      : '';
  }

  // Ao tirar um coração, o card some; o foco vai para o coração vizinho (ou para o título)
  document.addEventListener('favoritos:mudou', e => {
    const id = e.detail && e.detail.id;
    const botoes = Array.from(grade.querySelectorAll('.fav-btn'));
    const posicao = botoes.findIndex(b => b.dataset.fav === id);

    desenhar();

    if (posicao >= 0) {
      const novos = grade.querySelectorAll('.fav-btn');
      (novos[posicao] || novos[novos.length - 1] || titulo).focus();
    }
  });

  btnLimpar.onclick = () => {
    if (confirm('Remover todas as lendas dos favoritos?')) {
      limparFavoritos();
      desenhar();
      titulo.focus();
      anunciar('Todos os favoritos foram removidos.');
    }
  };

  desenhar();
})();