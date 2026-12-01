/* =========================================================
   script.js — funções COMUNS a todas as páginas
   1. Tema claro/escuro      4. Favoritos
   2. Menu mobile            5. Painel de acessibilidade
   3. Busca da navbar        6. Ícone de login e carrossel
   Precisa do mitos.js carregado antes.
   ========================================================= */

// Páginas dentro de subpastas (ex.: mitos/mula.html) declaram <body data-raiz="../">
// para que os links gerados por JavaScript apontem para o lugar certo.
const RAIZ = document.body.dataset.raiz || '';

const html = document.documentElement;

// Aviso para leitores de tela (ex.: "Saci adicionado aos favoritos")
const avisoLeitor = document.createElement('div');
avisoLeitor.className = 'visually-hidden';
avisoLeitor.setAttribute('role', 'status');
avisoLeitor.setAttribute('aria-live', 'polite');
document.body.appendChild(avisoLeitor);

function anunciar(texto) {
  avisoLeitor.textContent = '';
  setTimeout(() => { avisoLeitor.textContent = texto; }, 50);
}

// ---------- 1. TEMA CLARO / ESCURO ----------
const btnTema = document.getElementById('theme-toggle');

function aplicarTema(tema) {
  html.dataset.theme = tema;
  btnTema.querySelector('i').className = tema === 'dark' ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
  localStorage.setItem('folkloria-tema', tema);
  atualizarPainel();   // mantém o botão Claro/Escuro do painel de acessibilidade em dia
}

btnTema.onclick = () => aplicarTema(html.dataset.theme === 'dark' ? 'light' : 'dark');

// ---------- 2. MENU MOBILE ----------
// Ao clicar no botão do menu, alterna a classe que controla sua abertura e fechamento
document.getElementById('menu-btn').onclick = () => 
  //Quando o elemento menu-btn for clicado, execute o código seguinte.

  document.getElementById('menu-links').classList.toggle('is-open');
  // O toggle adiciona a classe is-open se não estiver presente, ou remove se já estiver, permitindo que o CSS alterne o menu entre aberto e fechado.

// ---------- 3. BUSCA EM TEMPO REAL (usa a lista MITOS do mitos.js) ----------
// Remove acentos e transforma o texto em letras minúsculas para facilitar a comparação
const limpar = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
                    // O 'NFD' separa, conceitualmente, o caractere base de seus sinais. Ex: a + acento

// Guarda o elemento HTML onde os resultados da busca serão exibidos
const lista = document.getElementById('search-results');
// Executa a busca sempre que o usuário digitar algo no campo de pesquisa
document.getElementById('search-input').oninput = e => {

  // Pega o texto digitado, remove espaços desnecessários e normaliza o texto
  const q = limpar(e.target.value.trim());
  // Se houver uma pesquisa, procura correspondências dentro da lista de mitos
  const achados = q
    ? MITOS.filter(m => limpar(`${m.nome} ${m.titulo} ${m.regioes.join(' ')} ${m.tags}`).includes(q))
    : [];

    // Cria os itens HTML com os resultados encontrados
  lista.innerHTML = achados.map(m => `<li><a href="${RAIZ}${m.url}">${m.nome}</a></li>`).join('');
  // Mostra a lista somente quando houver resultados
  lista.hidden = !achados.length;
};

// ---------- 4. FAVORITOS ----------
// Guardados no navegador (localStorage) como uma lista de ids: ['saci', 'iara']
const CHAVE_FAV = 'folkloria-favoritos';

function lerFavoritos() {
  try {
    const f = JSON.parse(localStorage.getItem(CHAVE_FAV));
    return Array.isArray(f) ? f : [];
  } catch (e) { return []; }
}

const ehFavorito = id => lerFavoritos().includes(id);

function alternarFavorito(id) {
  let favs = lerFavoritos();
  const agora = !favs.includes(id);
  favs = agora ? [...favs, id] : favs.filter(f => f !== id);
  try { localStorage.setItem(CHAVE_FAV, JSON.stringify(favs)); } catch (e) {}
  return agora;
}

function limparFavoritos() {
  try { localStorage.removeItem(CHAVE_FAV); } catch (e) {}
  sincronizarFavoritos();
}

// HTML do botão de coração (use dentro de qualquer card)
function botaoFavHTML(m) {
  const fav = ehFavorito(m.id);
  return `<button class="fav-btn" type="button" data-fav="${m.id}" data-nome="${m.titulo}"
            aria-pressed="${fav}" aria-label="Favoritar ${m.titulo}">
            <i class="${fav ? 'fa-solid' : 'fa-regular'} fa-heart" aria-hidden="true"></i>
          </button>`;
}

// HTML do card de uma lenda (usado nas páginas Lendas e Favoritos)
function cardLendaHTML(m) {
  return `
    <li class="lenda-item">
      <a class="lenda-card" href="${RAIZ}${m.url}">
        <img src="${RAIZ}${encodeURI(m.imagem)}" alt="" loading="lazy">
        <span>${m.titulo}</span>
      </a>
      ${botaoFavHTML(m)}
    </li>`;
}

// Deixa todos os corações da página e o contador da navbar iguais à lista salva
function sincronizarFavoritos() {
  const favs = lerFavoritos();

  document.querySelectorAll('.fav-btn').forEach(b => {
    const ativo = favs.includes(b.dataset.fav);
    b.setAttribute('aria-pressed', ativo);
    const icone = b.querySelector('i');
    if (icone) icone.className = (ativo ? 'fa-solid' : 'fa-regular') + ' fa-heart';
  });

  // só conta ids que ainda existem no acervo
  const total = favs.filter(id => MITOS.some(m => m.id === id)).length;
  const link = document.querySelector('.fav-link');
  if (link) {
    link.querySelector('i').className = (total ? 'fa-solid' : 'fa-regular') + ' fa-heart';
    link.setAttribute('aria-label', `Meus favoritos (${total})`);
    const selo = link.querySelector('.fav-count');
    selo.textContent = total > 9 ? '9+' : total;
    selo.hidden = total === 0;
  }
}

// Clique em qualquer coração (inclusive os criados depois por JavaScript)
document.addEventListener('click', e => {
  const botao = e.target.closest('.fav-btn');
  if (!botao) return;

  const id = botao.dataset.fav;
  const agora = alternarFavorito(id);
  sincronizarFavoritos();

  const nome = botao.dataset.nome || id;
  anunciar(agora ? `${nome} adicionado aos favoritos.` : `${nome} removido dos favoritos.`);

  // avisa as páginas que mostram a lista (Lendas com filtro, Favoritos)
  document.dispatchEvent(new CustomEvent('favoritos:mudou', { detail: { id, favorito: agora } }));
});

// Se os favoritos mudarem em outra aba, esta aba acompanha
window.addEventListener('storage', e => {
  if (e.key === CHAVE_FAV) {
    sincronizarFavoritos();
    document.dispatchEvent(new CustomEvent('favoritos:mudou', { detail: {} }));
  }
});

// ---------- 5. PAINEL DE ACESSIBILIDADE ----------
// Cada opção vira um atributo no <html> (data-texto, data-contraste...),
// e o style.css muda a aparência a partir deles. As escolhas ficam salvas.
const CHAVE_ACESS = 'folkloria-acess';

function lerAcess() {
  try { return JSON.parse(localStorage.getItem(CHAVE_ACESS)) || {}; } catch (e) { return {}; }
}

function aplicarAcess() {
  const a = lerAcess();
  ['texto', 'contraste', 'fonte', 'espaco', 'links', 'movimento'].forEach(k => {
    if (a[k]) html.dataset[k] = a[k]; else delete html.dataset[k];
  });
  atualizarPainel();
}

function definirAcess(chave, valor) {
  const a = lerAcess();
  if (valor) a[chave] = valor; else delete a[chave];
  try { localStorage.setItem(CHAVE_ACESS, JSON.stringify(a)); } catch (e) {}
  aplicarAcess();
}

function atualizarPainel() {
  const painel = document.getElementById('acess-painel');
  if (!painel) return;
  const a = lerAcess();

  painel.querySelectorAll('.acess-opcao[data-acess]').forEach(b => {
    b.setAttribute('aria-pressed', (a[b.dataset.acess] || '') === b.dataset.valor);
  });
  painel.querySelectorAll('.acess-switch').forEach(b => {
    b.setAttribute('aria-checked', a[b.dataset.acess] === b.dataset.valor);
  });
  painel.querySelectorAll('[data-tema]').forEach(b => {
    b.setAttribute('aria-pressed', html.dataset.theme === b.dataset.tema);
  });
}

function criarPainelAcessibilidade() {
  const caixa = document.createElement('div');
  caixa.className = 'acess';
  caixa.innerHTML = `
    <button class="acess-btn" id="acess-btn" type="button" aria-haspopup="dialog"
            aria-expanded="false" aria-controls="acess-painel" aria-label="Abrir opções de acessibilidade">
      <i class="fa-solid fa-universal-access" aria-hidden="true"></i>
    </button>

    <section class="acess-painel" id="acess-painel" role="dialog" aria-labelledby="acess-titulo" hidden>
      <div class="acess-topo">
        <h2 id="acess-titulo">Acessibilidade</h2>
        <button class="acess-fechar" id="acess-fechar" type="button" aria-label="Fechar opções de acessibilidade">
          <i class="fa-solid fa-xmark" aria-hidden="true"></i>
        </button>
      </div>

      <div class="acess-grupo" role="group" aria-labelledby="ag-texto">
        <p class="acess-rotulo" id="ag-texto">Tamanho do texto</p>
        <div class="acess-linha">
          <button class="acess-opcao" type="button" data-acess="texto" data-valor="">Normal</button>
          <button class="acess-opcao" type="button" data-acess="texto" data-valor="1">Grande</button>
          <button class="acess-opcao" type="button" data-acess="texto" data-valor="2">Maior</button>
        </div>
      </div>

      <div class="acess-grupo" role="group" aria-labelledby="ag-tema">
        <p class="acess-rotulo" id="ag-tema">Tema</p>
        <div class="acess-linha">
          <button class="acess-opcao" type="button" data-tema="light"><i class="fa-solid fa-sun" aria-hidden="true"></i> Claro</button>
          <button class="acess-opcao" type="button" data-tema="dark"><i class="fa-solid fa-moon" aria-hidden="true"></i> Escuro</button>
        </div>
      </div>

      <div class="acess-grupo">
        <button class="acess-switch" type="button" role="switch" aria-checked="false" data-acess="contraste" data-valor="alto"><span>Alto contraste</span><span class="acess-chave" aria-hidden="true"></span></button>
        <button class="acess-switch" type="button" role="switch" aria-checked="false" data-acess="fonte" data-valor="simples"><span>Fonte simples</span><span class="acess-chave" aria-hidden="true"></span></button>
        <button class="acess-switch" type="button" role="switch" aria-checked="false" data-acess="espaco" data-valor="1"><span>Mais espaço entre letras e linhas</span><span class="acess-chave" aria-hidden="true"></span></button>
        <button class="acess-switch" type="button" role="switch" aria-checked="false" data-acess="links" data-valor="sub"><span>Sublinhar todos os links</span><span class="acess-chave" aria-hidden="true"></span></button>
        <button class="acess-switch" type="button" role="switch" aria-checked="false" data-acess="movimento" data-valor="reduzido"><span>Reduzir animações</span><span class="acess-chave" aria-hidden="true"></span></button>
      </div>

      <button class="acess-reset" id="acess-reset" type="button"><i class="fa-solid fa-rotate-left" aria-hidden="true"></i> Restaurar padrão</button>
      <p class="acess-nota">Suas escolhas ficam salvas neste navegador.</p>
    </section>`;
  document.body.appendChild(caixa);

  const btn = document.getElementById('acess-btn');
  const painel = document.getElementById('acess-painel');

  function abrir(abrir) {
    painel.hidden = !abrir;
    btn.setAttribute('aria-expanded', abrir);
    if (abrir) document.getElementById('acess-fechar').focus();
  }

  btn.onclick = () => abrir(painel.hidden);
  document.getElementById('acess-fechar').onclick = () => { abrir(false); btn.focus(); };
  painel.addEventListener('keydown', e => {
    if (e.key === 'Escape') { abrir(false); btn.focus(); }
  });

  // opções (Normal/Grande/Maior) e interruptores
  painel.addEventListener('click', e => {
    const opcao = e.target.closest('.acess-opcao[data-acess]');
    const chave = e.target.closest('.acess-switch');
    const tema = e.target.closest('[data-tema]');

    if (opcao) definirAcess(opcao.dataset.acess, opcao.dataset.valor);
    if (chave) {
      const ligado = chave.getAttribute('aria-checked') === 'true';
      definirAcess(chave.dataset.acess, ligado ? '' : chave.dataset.valor);
    }
    if (tema) aplicarTema(tema.dataset.tema);
  });

  // restaurar: apaga as opções e volta o tema para a preferência do sistema
  document.getElementById('acess-reset').onclick = () => {
    try { localStorage.removeItem(CHAVE_ACESS); } catch (e) {}
    aplicarAcess();
    aplicarTema(matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    anunciar('Opções de acessibilidade restauradas.');
  };
}

// ---------- 6. ÍCONE DE LOGIN (muda se a pessoa já entrou) ----------

// Função responsável por atualizar o ícone e o texto de acessibilidade do login
function atualizarIconeLogin() {

   // Procura o link de login na página
  const link = document.querySelector('.login-link');
   // Se o link não existir nesta página, encerra a função
  if (!link) return;

   // Começa assumindo que não existe usuário conectado
  let usuario = null;

  // Tenta recuperar os dados do usuário salvos no navegador
  try { usuario = JSON.parse(localStorage.getItem('folkloria-usuario')); } catch (e) {} // Se houver algum erro ao ler os dados, mantém usuario como null

  link.querySelector('i').className = usuario ? 'fa-solid fa-circle-user' : 'fa-regular fa-circle-user';
  // Se existe usuário, mostra o ícone preenchido; caso contrário, mostra o ícone normal
  link.setAttribute('aria-label', usuario ? `Minha conta (${usuario.nome})` : 'Entrar na conta');
   // Atualiza o texto usado por leitores de tela
}

// ---------- Inicialização ----------
aplicarTema(html.dataset.theme);
criarPainelAcessibilidade();
aplicarAcess();
sincronizarFavoritos();
atualizarIconeLogin();

// ---------- CARROSSÉIS (rolagem nativa com scroll-snap) ----------
// Liga as setas a uma faixa de cards. Se a página não tiver a faixa, não faz nada.
function ligarCarrossel(idTrilho, idAnterior, idProximo) {
  const trilho = document.getElementById(idTrilho);
  if (!trilho) return;

  const passo = () => {
    const card = trilho.firstElementChild;
    if (!card) return 0;
    const espaco = parseFloat(getComputedStyle(trilho).columnGap) || 0;   // espaço entre cards
    return card.offsetWidth + espaco;
  };
  const suave = () =>
    (html.dataset.movimento === 'reduzido' || matchMedia('(prefers-reduced-motion: reduce)').matches) ? 'auto' : 'smooth';

  document.getElementById(idProximo).onclick = () => trilho.scrollBy({ left: passo(), behavior: suave() });
  document.getElementById(idAnterior).onclick = () => trilho.scrollBy({ left: -passo(), behavior: suave() });
}

ligarCarrossel('carousel-track', 'carousel-prev', 'carousel-next');   // página inicial: "Os mais Famosos"
ligarCarrossel('versoes-track', 'versoes-prev', 'versoes-next');      // páginas dos mitos: "Sua versão"