# 🌼✨Folkloria Brasil 
Repositorio com o objetivo de documentar e apresentar a criação do Projeto Final, da matéria Desenvolvimento de Interface do Curso Ciência da Computação.
## Sobre o Projeto:
O Folkloria Brasil é o projeto final da disciplina Desenvolvimento de Interfaces (2/2026), do CEUB, desenvolvido por Maria Clara Pereira da Fonseca sob orientação do Prof. Dr. Felipe Batista da Silva. Trata-se de um site educativo que cataloga, reconta e preserva mitos e lendas do folclore das cinco regiões do Brasil. O projeto partiu de um protótipo desenhado no Canva e foi construído com HTML, CSS e JavaScript puros, sem frameworks. Tem duas paletas de cores, a Floresta ao Amanhecer (modo claro) e a Floresta à Noite (modo escuro), escolhidas a partir da psicologia das cores e das diretrizes de acessibilidade WCAG 2.2. A escrita do código e dos textos contou com o apoio de uma IA (Claude, da Anthropic).
## Para que serve:
O site funciona como um acervo digital de consulta e descoberta sobre o folclore brasileiro. Com ele, é possível:
- Estudar e pesquisar: cada mito tem uma página própria, com origem, história e características (região, popularidade, aparência e aparições).
- Descobrir pelo mapa: em Explorar, a pessoa escolhe uma região do Brasil e vê os mitos ligados a ela.
- Guardar favoritos: o coração nos cartões monta uma lista pessoal, que fica salva no navegador.
- Contribuir: pelo formulário de Contatos, qualquer visitante pode contar uma lenda que ouviu ou uma variação de uma história do site. Os relatos escolhidos aparecem na seção Sua versão da página do mito.
- Ler do seu jeito: modo claro e escuro e um painel de acessibilidade (texto maior, alto contraste, fonte simples e outras opções).
O público-alvo são estudantes da educação básica e superior, professores, curiosos e entusiastas da cultura popular brasileira.
 

## Como Navegar no site:
- Barra de navegação. Fica fixa no topo de todas as páginas. À esquerda ficam o logotipo e os links Início, Lendas&Mitos, Explorar e Contatos (a página atual aparece destacada). À direita ficam o botão de tema (sol/lua), a busca (mostra resultados enquanto você digita), o coração dos favoritos (com a contagem) e o ícone de login. No celular, os links ficam atrás do botão de menu (três barras).

Caminhos sugeridos.
1. Quero conhecer uma lenda específica: use a busca da barra de navegação ou abra Lendas&Mitos, onde dá para filtrar por nome, região e popularidade (botão de funil) e clicar no cartão do mito.
2. Quero ver o que existe em cada parte do Brasil: abra Explorar, clique em uma região do mapa (ou na legenda) e escolha um mito da lista.
3. Conheço uma história que não está no site: abra Contatos, preencha o formulário e envie o seu relato. Na página de cada mito, o link Conte a sua leva ao formulário já com o nome do mito.

**Na página de um mito:** Leia a origem e a história, veja a ficha de características, favorite com o coração e percorra as versões enviadas por leitores em Sua versão.
Favoritos e conta. O coração da barra de navegação abre a lista de favoritos. O ícone de usuário leva ao login (simulado).

**Acessibilidade:** O botão redondo no canto inferior esquerdo abre o painel de acessibilidade em qualquer página. As escolhas ficam salvas.

**Teclado:** Todo o site pode ser usado sem mouse: Tab e Shift+Tab percorrem os elementos, Enter ou Espaço ativam botões e links, e Esc fecha o painel de filtros e o painel de acessibilidade. No mapa, use os botões da legenda, que fazem o mesmo que o clique nas regiões.

**Rodapé:** Traz os mesmos links de navegação, o atalho Voltar ao topo, as redes sociais e os créditos.


## Como executar
1.  Baixe ou clone o repositório: [inserir link do GitHub].
2.  Abra a pasta no VS Code.
3.  Com a extensão Live Server instalada, clique em Go Live; o site abre em http://127.0.0.1:5500.
4.  Também é possível abrir o index.html diretamente no navegador. É necessário ter internet, pois fontes e ícones são carregados por CDN.


## Organização do repositorio
``` text
   Folklore-Brasileiro-Site/
    ├── README.md         esta documentação
    ├── index.html        página inicial
    ├── lendas.html       catálogo de lendas e mitos
    ├── explorar.html     mapa interativo por região
    ├── contato.html      contatos e formulário de relatos
    ├── favoritos.html    lista de favoritos
    ├── login.html        login (simulado)
    ├── mitos/            uma página por mito
    │   ├── mula.html     (modelo das demais)
    │   ├── iara.html
    │   ├── curupira.html
    │   ├── boitata.html
    │   └── saci.html
    ├── style.css         estilos de todas as páginas
    ├── script.js         funções comuns a todas as páginas
    ├── mitos.js          dados dos mitos (fonte única do site)
    ├── lendas.js         lógica de lendas.html
    ├── explorar.js       lógica de explorar.html
    ├── contato.js        lógica de contato.html
    ├── favoritos.js      lógica de favoritos.html
    ├── login.js          lógica de login.html
    └── asset/            imagens (veja asset/ARQUIVOS-NECESSARIOS.txt)
