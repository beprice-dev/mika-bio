/* ===================================================================
   CONFIGURAÇÃO DA BIO · Micaela Souza (Mika)
   Tudo o que muda fica aqui. Edite só o que está entre aspas e salve.
   NUNCA coloque senha, token ou chave neste arquivo (ele é público).
   =================================================================== */
window.MIKA = {
  nome: 'Micaela Souza',
  apelido: 'Mika',
  instagram: 'https://www.instagram.com/souamika.ela',
  instagramUser: '@souamika.ela',
  telegram: 'https://t.me/+80LNT9JMam5hMWVk',

  /* Planner (teste até 15/01): Pix R$ 27,90 dentro da conversa (Worker
     mika-planner, modelo Match). O link Asaas fica só de reserva: se o
     worker estiver vazio, o botão do planner volta a abrir o link. */
  planner: {
    nome: 'Planner Princípios da Minha Mãe — Casa, Fé e Rotina 2027',
    preco: 'R$ 27,90',
    worker: 'https://mika-planner.painel-demo.workers.dev',
    link: 'https://www.asaas.com/000/c/pn6ikec07dgc2lt0',
    brinde: 'brinde/fechando-o-ano-mika.pdf'
  },

  /* Planner Personalizado: feito pra mãe de quem compra, com ou sem
     devocional. Pix R$ 79,90 no mesmo Worker; entrega em até 24h depois
     de receber nome, dedicatória e foto (opcional). */
  plannerPersonalizado: {
    nome: 'Planner Personalizado pra sua mãe',
    preco: 'R$ 79,90',
    worker: 'https://mika-planner.painel-demo.workers.dev'
  },

  /* Fotos (troque o arquivo na pasta img mantendo o mesmo nome) */
  fotos: {
    topo: 'img/mika_hero.webp',
    topoJpg: 'img/mika_hero.jpg',
    avatar: 'img/mika_avatar.jpg'
  },

  /* Vídeo do topo (opcional). Vazio = mostra a foto.
     Ex.: 'assets/video/mika_hero.mp4' (curto, sem som, em loop, até ~4 MB).
     Quem pede "menos movimento" no celular vê só a foto. */
  videoUrl: 'video/mika_hero.mp4',

  /* A conversa abre sozinha depois deste tempo (milissegundos). 0 = não abre sozinha.
     Ajustado pro instante em que ela aponta no vídeo do topo (~4.6s). */
  abrirApos: 4700,

  /* ÁUDIOS DA MIKA (voz sintética; o chat mostra o selo "voz sintética").
     Coloque o arquivo em assets/audio/ com o nome exato (ex.: 01_boas_vindas.m4a).
     Aceita .m4a ou .mp3. Se o arquivo não existir, o áudio simplesmente não aparece.
     O texto abaixo aparece como legenda pequena embaixo do áudio. */
  audios: {
    '01_boas_vindas':      'Oi, amor! Que bom que você veio aqui. Deixei esse cantinho prontinho pra você me conhecer melhor. Fica à vontade, tá?',
    '02_viagens':          'Ai, viajar é minha paixão. Dubai, França, Itália, Egito… minha mala nunca fica guardada muito tempo. Qual é o próximo lugar dos seus sonhos?',
    '03_gostos':           'Eu sou meio de tudo, sabia? Amo um risoto alla milanese, ouço ópera quando quero me exibir e funk quando quero dançar.',
    '04_convite_telegram': 'Olha, as coisas mais especiais eu guardo pro meu grupo no Telegram. Lá tem prévia que não vai pra lugar nenhum. Entra lá que eu tô te esperando.',
    '05_onde_compro':      'Sempre me perguntam onde eu compro minhas coisas. Tô montando uma listinha com as minhas marcas favoritas e já já coloco aqui pra você.',
    '06_instagram':        'Me segue lá no Instagram também, que eu posto um pouquinho do meu dia a dia.',
    '07_despedida':        'Adorei você ter passado aqui. Volta sempre, tá? Beijinho!'
  },
  pastaAudios: 'assets/audio/',

  /* ONDE EU COMPRO · links de parceiro (afiliados).
     Vazio = aparece "em breve". Para adicionar, copie o modelo:
       { marca: 'Nome da loja', item: 'o que ela usa', link: 'https://...', parceiro: true },
     parceiro: true  -> mostra o selo "link de parceiro" (obrigatório para afiliado).
     parceiro: false -> só para indicação sem comissão. */
  ondeEuCompro: [
  ]
};
