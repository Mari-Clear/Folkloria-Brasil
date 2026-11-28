/* =========================================================
   ACERVO DE MITOS — fonte única de dados do site.
   A página Lendas&Mitos e a busca da navbar leem esta lista.
 
   PARA ADICIONAR UM MITO NOVO: copie um bloco { ... }, cole no
   final da lista (antes do "];") e troque os dados. Pronto:
   ele aparece na grade, nos filtros e na busca automaticamente.
 
   Campos:
   nome          nome curto (busca, ordenação A–Z)
   titulo        texto que aparece embaixo da imagem
   regioes       lista com: 'Norte', 'Nordeste', 'Centro-Oeste',
                 'Sudeste', 'Sul' ou 'Todo o Brasil'
   popularidade  de 1 a 5 (usado em "Mais populares")
   url           página do mito, a partir da raiz do site (ex.: 'mitos/saci.html')
   icone         ícone Font Awesome da lista do Explorar (ex.: 'fa-wind')
   imagem        caminho da ilustração
   tags          palavras extras para a busca (sem acento, em minúsculas)
   ========================================================= */

const MITOS = [
  {
    nome: 'Mula Sem Cabeça',
    titulo: 'Mula Sem Cabeça',
    regioes: ['Todo o Brasil'],
    popularidade: 4,
    url: 'mitos/mula.html',
    imagem: 'asset/mula-sem-cabeca-placeholder.jpg',
    tags: 'fogo cavalo assombracao cabeca maldicao'
  },
  {
    nome: 'Iara',
    titulo: "Iara, Mãe d'água",
    regioes: ['Norte'],
    popularidade: 5,
    url: 'mitos/iara.html',
    imagem: 'asset/Iara-placeholder.jpg',
    tags: 'sereia rio amazonia mae dagua'
  },
  {
    nome: 'Curupira',
    titulo: 'Curupira',
    regioes: ['Norte'],
    popularidade: 4,
    url: 'mitos/curupira.html',
    imagem: 'asset/curupira-placeholder.jpg',
    tags: 'floresta protetor pes virados'
  },
  {
    nome: 'Boitatá',
    titulo: 'Boitatá',
    regioes: ['Sul'],
    popularidade: 4,
    url: 'mitos/boitata.html',
    imagem: 'asset/boitata-placeholder.jpg',
    tags: 'cobra de fogo serpente campos'
  },
  {
    nome: 'Saci',
    titulo: 'Saci-Pererê',
    regioes: ['Sul'],
    popularidade: 5,
    url: 'mitos/saci.html',
    imagem: 'asset/saci-placeholder.jpg',
    tags: 'perere perna so redemoinho gorro vermelho'
  }
];