/* =========================================================
   CONTATOS — formulário para contar lendas e variações.
   - Valida os campos com mensagens claras.
   - Mostra o contador de caracteres da história.
   - O envio é SIMULADO (não há servidor). Para enviar de
     verdade, troque o trecho marcado "ENVIO" por um fetch()
     para um serviço de formulários ou para o seu back-end.
   ========================================================= */
(function () {
  const form = document.getElementById('contato-form');
  const caixaOk = document.getElementById('contato-ok');
  const btnOutra = document.getElementById('enviar-outra');
  const contador = document.getElementById('dica-c-historia');

  const campos = {
    nome:     { input: document.getElementById('c-nome'),     erro: document.getElementById('erro-c-nome') },
    email:    { input: document.getElementById('c-email'),    erro: document.getElementById('erro-c-email') },
    mito:     { input: document.getElementById('c-mito'),     erro: document.getElementById('erro-c-mito') },
    historia: { input: document.getElementById('c-historia'), erro: document.getElementById('erro-c-historia') }
  };

  const MIN_HISTORIA = 30;
  const MAX_HISTORIA = 1500;

  // ---------- Sugestões de mitos (vêm do mitos.js, se existir) ----------
  if (typeof MITOS !== 'undefined') {
    document.getElementById('sugestoes-mitos').innerHTML =
      MITOS.map(m => `<option value="${m.nome}"></option>`).join('');
  }

  // ---------- Contador de caracteres ----------
  function atualizarContador() {
    const n = campos.historia.input.value.length;
    contador.textContent = `${n} / ${MAX_HISTORIA} caracteres (mínimo de ${MIN_HISTORIA})`;
  }
  campos.historia.input.addEventListener('input', atualizarContador);

  // ---------- Erros ----------
  function mostrarErro(c, mensagem) {
    c.erro.textContent = mensagem;
    c.erro.hidden = false;
    c.input.setAttribute('aria-invalid', 'true');
  }

  function limparErro(c) {
    c.erro.hidden = true;
    c.input.removeAttribute('aria-invalid');
  }

  // O erro some assim que a pessoa volta a digitar naquele campo
  Object.values(campos).forEach(c => c.input.addEventListener('input', () => limparErro(c)));

  // ---------- Validação: devolve o primeiro campo com problema (ou null) ----------
  function validar() {
    let primeiro = null;
    const falhar = (c, msg) => { mostrarErro(c, msg); primeiro = primeiro || c.input; };

    Object.values(campos).forEach(limparErro);

    const nome = campos.nome.input.value.trim();
    const email = campos.email.input.value.trim();
    const mito = campos.mito.input.value.trim();
    const historia = campos.historia.input.value.trim();

    if (nome.length < 2) falhar(campos.nome, 'Digite seu nome (pelo menos 2 letras).');

    if (!email) falhar(campos.email, 'Digite seu e-mail.');
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) falhar(campos.email, 'Digite um e-mail válido, como nome@email.com.');

    if (!mito) falhar(campos.mito, 'Diga de qual mito ou lenda é a sua história.');

    if (!historia) falhar(campos.historia, 'Conte a sua história.');
    else if (historia.length < MIN_HISTORIA) falhar(campos.historia, `Conte um pouco mais: faltam ${MIN_HISTORIA - historia.length} caracteres para o mínimo de ${MIN_HISTORIA}.`);

    return primeiro;
  }

  // ---------- Enviar ----------
  form.addEventListener('submit', e => {
    e.preventDefault();

    const invalido = validar();
    if (invalido) { invalido.focus(); return; }

    // ===== ENVIO (simulado) =====
    // Aqui entraria o fetch() para um servidor, por exemplo:
    // fetch('URL_DO_SERVIDOR', { method: 'POST', body: new FormData(form) })
    // ============================

    document.getElementById('ok-nome').textContent = campos.nome.input.value.trim().split(' ')[0];
    document.getElementById('ok-mito').textContent = campos.mito.input.value.trim();

    form.hidden = true;
    caixaOk.hidden = false;
    form.reset();
    atualizarContador();
    document.getElementById('ok-titulo').focus();
  });

  // ---------- Contar outra história ----------
  btnOutra.addEventListener('click', () => {
    caixaOk.hidden = true;
    form.hidden = false;
    campos.nome.input.focus();
  });
})();