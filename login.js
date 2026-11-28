/* =========================================================
   LOGIN SIMPLES (simulado, só no navegador)
   - Valida e-mail e senha.
   - Se estiver tudo certo, guarda só nome e e-mail no
     localStorage (a senha NUNCA é guardada).
   - Um login de verdade precisa de um servidor (back-end).
   ========================================================= */
(function () {
  const CHAVE = 'folkloria-usuario';

  const boxForm = document.getElementById('login-form-box');
  const boxLogado = document.getElementById('logado-box');
  const form = document.getElementById('login-form');
  const campoEmail = document.getElementById('login-email');
  const campoSenha = document.getElementById('login-senha');
  const erroEmail = document.getElementById('erro-email');
  const erroSenha = document.getElementById('erro-senha');
  const btnSenha = document.getElementById('senha-btn');
  const btnSair = document.getElementById('sair-btn');

  // ---------- Mostrar / esconder a senha ----------
  btnSenha.onclick = () => {
    const mostrar = campoSenha.type === 'password';
    campoSenha.type = mostrar ? 'text' : 'password';
    btnSenha.setAttribute('aria-label', mostrar ? 'Esconder senha' : 'Mostrar senha');
    btnSenha.querySelector('i').className = mostrar ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye';
  };

  // ---------- Erros ----------
  function mostrarErro(campo, paragrafo, mensagem) {
    paragrafo.textContent = mensagem;
    paragrafo.hidden = false;
    campo.setAttribute('aria-invalid', 'true');
  }

  function limparErro(campo, paragrafo) {
    paragrafo.hidden = true;
    campo.removeAttribute('aria-invalid');
  }

  // O erro some assim que a pessoa volta a digitar
  campoEmail.oninput = () => limparErro(campoEmail, erroEmail);
  campoSenha.oninput = () => limparErro(campoSenha, erroSenha);

  // ---------- Telas ----------
  function mostrarLogado(usuario) {
    document.getElementById('logado-nome').textContent = usuario.nome;
    document.getElementById('logado-email').textContent = usuario.email;
    boxForm.hidden = true;
    boxLogado.hidden = false;
  }

  function mostrarFormulario() {
    boxLogado.hidden = true;
    boxForm.hidden = false;
  }

  // ---------- Enviar ----------
  form.onsubmit = e => {
    e.preventDefault();

    const email = campoEmail.value.trim();
    const senha = campoSenha.value;
    let primeiroInvalido = null;

    limparErro(campoEmail, erroEmail);
    limparErro(campoSenha, erroSenha);

    if (!email) {
      mostrarErro(campoEmail, erroEmail, 'Digite seu e-mail.');
      primeiroInvalido = campoEmail;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      mostrarErro(campoEmail, erroEmail, 'Digite um e-mail válido, como nome@email.com.');
      primeiroInvalido = campoEmail;
    }

    if (!senha) {
      mostrarErro(campoSenha, erroSenha, 'Digite sua senha.');
      primeiroInvalido = primeiroInvalido || campoSenha;
    } else if (senha.length < 6) {
      mostrarErro(campoSenha, erroSenha, 'A senha precisa ter pelo menos 6 caracteres.');
      primeiroInvalido = primeiroInvalido || campoSenha;
    }

    if (primeiroInvalido) { primeiroInvalido.focus(); return; }

    // Nome = parte do e-mail antes do @, com a primeira letra maiúscula
    const parte = email.split('@')[0];
    const nome = parte.charAt(0).toUpperCase() + parte.slice(1);
    const usuario = { nome, email };

    localStorage.setItem(CHAVE, JSON.stringify(usuario));
    form.reset();
    mostrarLogado(usuario);
    atualizarIconeLogin();                       // função do script.js
    document.getElementById('logado-titulo').focus();
  };

  // ---------- Sair ----------
  btnSair.onclick = () => {
    localStorage.removeItem(CHAVE);
    mostrarFormulario();
    atualizarIconeLogin();
    campoEmail.focus();
  };

  // ---------- Ao abrir a página: já está logado? ----------
  const salvo = localStorage.getItem(CHAVE);
  if (salvo) {
    try { mostrarLogado(JSON.parse(salvo)); } catch (e) { localStorage.removeItem(CHAVE); }
  }
})();