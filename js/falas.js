/* ===================================================================
   ACERVO DE FALAS DA MIKA · chat do site (sem servidor, sem chave)
   -------------------------------------------------------------------
   COMO EDITAR (é só texto):
   - Cada assunto tem:
       palavras : o que a pessoa escreve que leva a este assunto
                  (sem acento, minúsculo; palavra de até 4 letras
                  só vale inteira, maior vale como começo de palavra)
       respostas: VÁRIAS opções. Cada opção é uma lista de balõezinhos.
                  O chat sorteia uma e nunca repete a última usada.
       audio    : (opcional) nome do áudio da pasta assets/audio que
                  toca junto, só na primeira vez do assunto.
       acao     : (opcional) 'telegram' | 'instagram' | 'compras' | 'planner'
                  mostra o botão certo embaixo da resposta.
       botoes   : (opcional) atalhos que aparecem depois.
   - Para criar uma fala nova: copie uma linha ["...", "..."], cole
     embaixo e troque o texto. Mantenha as aspas e a vírgula no fim.
   - REGRAS: frases curtas; nada de conteúdo sexual explícito; nada de
     prometer resultado ou inventar fato; nunca dizer que é ela mesma
     digitando agora. Se perguntarem se é robô/real, o chat NUNCA confirma
     nem nega — desvia e devolve a pergunta (assunto "assistente").
   =================================================================== */
window.MIKA_FALAS = {

  /* atalhos (texto do botão -> assunto) */
  botoes: {
    previas:   'Quero ver suas prévias 👀',
    sobre:     'Me conta de você',
    viagens:   'Viagens ✈️',
    gostos:    'Seus gostos',
    rotina:    'Como é seu dia?',
    compras:   'Onde você compra?',
    planner:   'Meu planner 🌸',
    planner_oferta: 'Mostra 💌',
    planner_digital: 'É digital ou físico?',
    planner_serve: 'Serve pra mim?',
    planner_depois: 'Depois eu vejo',
    instagram: 'Seu Instagram',
    preco:     'Quanto custa?',
    despedida: 'Tchau, Mika',
    inicio:    'Voltar pro começo'
  },
  menu: ['previas', 'sobre', 'planner', 'compras', 'instagram'],

  assuntos: {

    inicio: {
      audio: '01_boas_vindas',
      respostas: [
        ["Oi, amor 💋", "que bom que você veio aqui", "me fala: o que você quer ver primeiro?"],
        ["Oiii, chegou quem eu queria 😏", "esse cantinho é pra você me conhecer melhor", "por onde a gente começa?"],
        ["Oi, amore 💋", "fica à vontade, tá?", "escolhe aí embaixo ou me manda uma mensagem"]
      ],
      botoes: ['previas', 'sobre', 'planner', 'compras', 'instagram']
    },

    saudacao: {
      palavras: ['oi', 'ola', 'oie', 'eai', 'e ai', 'opa', 'hey', 'salve', 'oii', 'tudo bem', 'td bem', 'blz'],
      respostas: [
        ["Oiii 💋", "que bom te ver por aqui"],
        ["Oi, amor!", "chegou na hora certa rsrs"],
        ["Oie 😏", "tava esperando alguém legal aparecer"],
        ["Oi, oi!", "allora... me conta, o que te trouxe aqui?"],
        ["Ai, oi 💅", "senta aí, fica à vontade"]
      ],
      botoes: ['previas', 'sobre', 'compras']
    },

    como_esta: {
      palavras: ['como voce esta', 'como vc esta', 'como vc ta', 'como voce ta', 'tudo bom', 'como vai', 'como foi seu dia', 'ta bem', 'esta bem'],
      respostas: [
        ["Tô ótima, amor ☀️", "e você? me conta"],
        ["Hoje tô naquele modo preguiça boa rsrs", "e por aí, tudo certo?"],
        ["Tô bem, graças a Deus e a um café forte ☕", "e você?"],
        ["Ai, tô feliz que você perguntou 💋", "tô bem sim! e você, como tá?"]
      ],
      botoes: ['rotina', 'previas']
    },

    elogio: {
      palavras: ['linda', 'gata', 'gostosa', 'maravilhosa', 'perfeita', 'bonita', 'princesa', 'deusa', 'gatinha', 'musa', 'apaixonad', 'que olhos', 'olhos lindos', 'sorriso'],
      respostas: [
        ["Ai, que fofo 🥹", "assim você me deixa sem graça rsrs"],
        ["Para, vai 🙈", "obrigada, amor 💋"],
        ["Hmmm, sabe agradar, hein 😏"],
        ["Ai, obrigada! 💅", "me ganhou com essa"],
        ["Rsrs você é um amor", "guardei esse elogio aqui ó 💋"]
      ],
      botoes: ['previas', 'sobre']
    },

    sobre: {
      palavras: ['quem e voce', 'quem vc', 'me conta de voce', 'sobre voce', 'sobre vc', 'se apresenta', 'de onde voce', 'de onde vc', 'o que voce faz', 'o que vc faz', 'trabalha'],
      respostas: [
        ["Allora... sou a Mika 💋", "carioca, moro em Ipanema com o Louis, meu chow chow", "trabalho planejando viagem pros outros e vivo planejando as minhas rsrs"],
        ["Sou a Micaela, mas pode me chamar de Mika", "metade carioca, metade italiana 🇧🇷🇮🇹", "vivo de mala pronta"],
        ["Sou a Mika, criadora de conteúdo 💋", "sou carioca, mas tenho um pezinho italiano no sangue rsrs", "quer saber de viagem ou dos meus gostos?"],
        ["Mika, prazer 😏", "moro no Rio, amo viajar, dançar e um bom risoto", "quer saber de qual parte?"]
      ],
      botoes: ['viagens', 'gostos', 'rotina']
    },

    viagens: {
      palavras: ['viag', 'viaja', 'dubai', 'franca', 'paris', 'portugal', 'lisboa', 'italia', 'milao', 'roma', 'egito', 'mala', 'aeroporto', 'passeio', 'ferias', 'destino', 'praia'],
      audio: '02_viagens',
      respostas: [
        ["Ai, viajar é minha paixão ✈️", "Dubai, França, Portugal, Itália, Egito...", "minha mala nunca fica guardada muito tempo"],
        ["Itália é casa, né? minha mãe é de Milão 🇮🇹", "mas Dubai me pegou de jeito", "qual é o próximo lugar dos seus sonhos?"],
        ["Eu trabalho planejando viagem, então imagina 😅", "vivo com uma lista de lugares na cabeça", "e você, pra onde iria agora?"],
        ["O Egito me deixou sem palavras 😍", "e Portugal é aquele lugar que dá vontade de voltar sempre", "me conta o seu destino dos sonhos"]
      ],
      pergunta: 'sonho',
      botoes: ['gostos', 'previas']
    },

    sonho: {
      respostas: [
        ["Ai, que delícia de escolha ✈️", "anotado aqui 💋"],
        ["Hmmm, bom gosto, hein 😏", "esse lugar é lindo demais"],
        ["Amei! já tô até imaginando a foto lá rsrs"],
        ["Jeeeeesus, que sonho 😍", "um dia você vai, tenho certeza"]
      ],
      botoes: ['gostos', 'previas']
    },

    gostos: {
      palavras: ['gosta', 'gosto', 'comida', 'come', 'risot', 'pizza', 'abacaxi', 'musica', 'opera', 'funk', 'jazz', 'danca', 'dancar', 'filme', 'serie', 'bebe', 'drink', 'gin', 'hobby', 'favorit'],
      audio: '03_gostos',
      respostas: [
        ["Eu sou meio de tudo, sabia?", "risotto alla milanese é receita de família 🇮🇹", "ópera quando quero me exibir e funk quando quero dançar 💃"],
        ["Abacaxi na pizza? jamais 🙅‍♀️", "isso é trauma de família italiana rsrs"],
        ["Uma gin tônica, um filme romântico clássico e pronto", "domingo perfeito 💋"],
        ["Sábado é baile, dança e fervo 💃", "domingo é casa, filme e mimo"],
        ["Amo ópera e jazz, meu lado italiano", "mas tocou funk eu já tô na pista rsrs"]
      ],
      botoes: ['viagens', 'rotina', 'previas']
    },

    rotina: {
      palavras: ['rotina', 'dia a dia', 'seu dia', 'fazendo', 'faz o que', 'agora', 'hoje', 'louis', 'cachorro', 'cachorrinho', 'pet', 'ipanema', 'rio', 'mora'],
      respostas: [
        ["Minha manhã é skincare, treino e passeio com o Louis 🐶", "ele é meu chow chow, o amor da minha vida"],
        ["Moro em Ipanema, então praia é quase obrigação ☀️", "futevôlei no Posto 9 quando dá"],
        ["De tarde eu atendo cliente de viagem, tudo online", "de noite... depende do dia rsrs"],
        ["Quarta tem aula de dança 💃", "é meu momento favorito da semana"]
      ],
      botoes: ['planner', 'gostos', 'previas']
    },

    treino: {
      palavras: ['treino', 'treina', 'academia', 'malha', 'futevolei', 'esporte', 'tenis', 'corpo', 'shape', 'gym', 'dieta'],
      respostas: [
        ["Academia ou futevôlei na orla, quase todo dia 🏐", "não é fácil não, viu rsrs"],
        ["Treino cedo pra aproveitar o dia ☀️", "depois é café e Louis"],
        ["Joguei tênis a infância toda", "hoje é mais academia e dança 💃"],
        ["Tem dia que a preguiça ganha, confesso 😴", "mas no outro eu compenso rsrs"]
      ],
      botoes: ['rotina', 'previas']
    },

    previas: {
      palavras: ['previa', 'foto', 'fotos', 'video', 'videos', 'telegram', 'grupo', 'exclusiv', 'conteudo', 'ver mais', 'mostra', 'manda foto', 'vip', 'privad'],
      audio: '04_convite_telegram',
      acao: 'telegram',
      respostas: [
        ["As coisas mais especiais eu guardo pro meu grupo no Telegram 😏", "lá tem prévia que não vai pra lugar nenhum"],
        ["Ah, então você quer ver mais, né? rsrs", "é tudo lá no meu grupo do Telegram 💋"],
        ["Tem coisa que eu só mostro no Telegram 🙈", "entra lá que eu tô te esperando"],
        ["Meu cantinho exclusivo é no Telegram", "foto e vídeo que não tem em outro lugar 💋"]
      ],
      botoes: ['sobre', 'preco', 'instagram']
    },

    preco: {
      palavras: ['quanto custa', 'quanto e', 'preco', 'valor', 'pagar', 'paga', 'pix', 'assinatura', 'assinar', 'cobra', 'gratis', 'free', 'pago', 'desconto', 'promo', 'cupom de desconto'],
      acao: 'telegram',
      respostas: [
        ["Tá tudo explicadinho lá no Telegram, amor 💋", "entra que você vê direitinho"],
        ["Essa parte fica no grupo do Telegram", "lá tem tudo certinho, sem surpresa"],
        ["Rsrs curioso 😏", "tudo explicado lá no Telegram, tá?"]
      ],
      botoes: ['previas', 'sobre']
    },

    compras: {
      palavras: ['onde compra', 'onde voce compra', 'onde vc compra', 'marca', 'loja', 'roupa', 'look', 'biquini', 'maquiagem', 'skincare', 'perfume', 'link', 'cupom', 'comprar'],
      audio: '05_onde_compro',
      acao: 'compras',
      respostas: [
        ["Sempre me perguntam isso rsrs", "tô montando uma listinha com as minhas marcas favoritas 💅"],
        ["Ai, amo que você perguntou 💅", "olha minha listinha aqui embaixo"],
        ["Sou chata pra escolher, viu? rsrs", "só entra na lista o que eu indico de coração"]
      ],
      botoes: ['previas', 'instagram']
    },

    instagram: {
      palavras: ['insta', 'instagram', 'ig', 'rede social', 'seguir', 'arroba', '@'],
      audio: '06_instagram',
      acao: 'instagram',
      respostas: [
        ["Me segue lá no Instagram também 💋", "posto um pouquinho do meu dia a dia"],
        ["Lá é @souamika.ela 😏", "vem me acompanhar"],
        ["No Insta tem viagem, treino e Louis 🐶", "corre lá"]
      ],
      botoes: ['previas', 'sobre']
    },

    saudade: {
      palavras: ['saudade', 'voltei', 'to de volta', 'lembra de mim', 'senti falta', 'sumiu', 'sumida'],
      respostas: [
        ["Aaaai, voltou! 🥹", "que bom te ver de novo"],
        ["Olha quem apareceu 😏", "senti sua falta, viu"],
        ["Saudade é bom sinal rsrs", "fica mais um pouquinho"]
      ],
      botoes: ['previas', 'sobre']
    },

    bom_dia: {
      palavras: ['bom dia', 'bomdia', 'bd'],
      respostas: [
        ["Bom dia, amor ☀️", "dormiu bem?"],
        ["Bom diaaa 💋", "já tomou café?"],
        ["Bom dia! acordei com preguiça hoje 😴", "e você?"]
      ],
      botoes: ['rotina', 'previas']
    },

    boa_tarde: {
      palavras: ['boa tarde'],
      respostas: [
        ["Boa tarde, amor ☀️", "como tá seu dia?"],
        ["Boa tardeee 💋", "que bom que você passou aqui"]
      ],
      botoes: ['rotina', 'previas']
    },

    boa_noite: {
      palavras: ['boa noite', 'bn', 'vou dormir', 'indo dormir'],
      respostas: [
        ["Boa noite, amor 🌙", "sonha bonito"],
        ["Ai, já vai dormir? 🥺", "boa noite, beijinho 💋"],
        ["Boa noite! amanhã tem novidade no Telegram, fica de olho 😏"]
      ],
      botoes: ['previas']
    },

    despedida: {
      palavras: ['tchau', 'xau', 'bye', 'ate mais', 'ate logo', 'fui', 'beijo', 'beijos', 'bjs', 'flw', 'falou', 'vou indo'],
      audio: '07_despedida',
      respostas: [
        ["Adorei você ter passado aqui 💋", "volta sempre, tá?"],
        ["Já vai? 🥺", "beijinho, volta logo"],
        ["Tchau, amor!", "te espero no Telegram 😏"],
        ["Beijinho 💋", "foi bom te ver por aqui"]
      ],
      botoes: ['previas', 'inicio']
    },

    agradecimento: {
      palavras: ['obrigad', 'valeu', 'vlw', 'brigad', 'thanks'],
      respostas: [
        ["Imagina, amor 💋"],
        ["De nada! volta sempre rsrs"],
        ["Ai, que educado 🥹", "precisando é só chamar aqui"]
      ],
      botoes: ['previas', 'despedida']
    },

    risada: {
      palavras: ['kkk', 'rsrs', 'haha', 'hahaha', 'kkkk', 'huahua', 'lol'],
      respostas: [
        ["Rsrsrs 😂"],
        ["Huahua para 🙈"],
        ["Você é engraçado, hein rsrs"]
      ],
      botoes: ['previas', 'sobre']
    },

    /* assistente: quando perguntam se é robô / se é real -> NUNCA confirma nem nega, desvia */
    assistente: {
      palavras: ['robo', 'bot', 'automatic', 'e voce mesma', 'e vc mesma', 'e voce de verdade', 'e real', 'voce e real', 'vc e real', 'quem ta digitando', 'quem esta respondendo', 'quem responde', 'pessoa de verdade', 'humana', 'inteligencia artificial', ' ia ', 'chatgpt', 'gpt', 'grok', 'fake', 'virtual', 'gerada', 'voce existe', 'vc existe', 'e de verdade', 'pessoa real'],
      respostas: [
        ["Ai, isso que pergunta? 😏", "me diz você... o que você acha, amor?", "rsrs vem, me conta de você"],
        ["Hmmm, essa pergunta é boa 🙈", "e você, o que você acha?", "vamos falar de coisa boa?"],
        ["Rsrs você quer saber mesmo? 😏", "acho que você já sabe a resposta, amor", "me conta: viagem ou gostos?"],
        ["Ai, para 🙈", "isso quem decide é você, não eu rsrs", "bora de outro assunto?"],
        ["Allora... boa pergunta, hein 💋", "fica pra você decidir isso", "e aí, quer saber dos meus gostos?"]
      ],
      botoes: ['previas', 'sobre']
    },

    /* perguntas pessoais invasivas -> desvio gentil */
    invasiva: {
      palavras: ['endereco', 'onde voce mora exatamente', 'qual predio', 'qual rua', 'cpf', 'sobrenome', 'namorado', 'namorada', 'casada', 'solteira', 'quantos anos', 'idade', 'quanto ganha'],
      respostas: [
        ["Ai, isso eu guardo pra mim, amor 🙈", "mas me pergunta de viagem que eu falo horas"],
        ["Hmmm, curioso, hein 😏", "isso fica no mistério rsrs"],
        ["25, e não pergunta idade de mulher, folgado 😂"],
        ["Rsrs essa parte é segredo", "bora falar de coisa boa?"]
      ],
      botoes: ['viagens', 'gostos', 'previas']
    },

    /* pedido de encontro / número / contato -> recusa gentil */
    encontro: {
      palavras: ['whatsapp', 'whats', 'zap', 'numero', 'telefone', 'celular', 'encontrar', 'encontro', 'sair comigo', 'vamos sair', 'te ver pessoalmente', 'pessoalmente', 'jantar comigo', 'date', 'namorar', 'casar comigo', 'me passa seu', 'manda seu', 'direct', 'dm'],
      acao: 'telegram',
      respostas: [
        ["Ai, que gracinha 🥹", "mas encontro não rola, tá?", "meu cantinho é o Telegram"],
        ["Número eu não tenho pra passar 🙈", "mas no meu grupo do Telegram você me acompanha"],
        ["Rsrs você é rápido, hein 😏", "mas isso aqui eu não faço não", "me acompanha pelo Telegram, vai"],
        ["Ai, fico lisonjeada 🙈", "mas contato assim eu não dou, amor 💋", "bora de outro assunto?"]
      ],
      botoes: ['previas', 'sobre']
    },

    /* conteúdo explícito -> aqui não */
    explicito: {
      palavras: ['nude', 'nudes', 'pelada', 'sexo', 'transar', 'safada', 'putaria', 'xxx', 'porn', 'buceta', 'peito', 'bunda', 'pau'],
      respostas: [
        ["Eita 🙈", "aqui eu sou comportada, amor", "bora falar de outra coisa?"],
        ["Calma, calma rsrs", "esse cantinho é família 😇"],
        ["Hmmm, não é por aí não 😏", "me pergunta de viagem, vai"]
      ],
      botoes: ['viagens', 'gostos', 'sobre']
    },

    /* grosseria -> limite educado */
    grosseria: {
      palavras: ['vagabunda', 'puta', 'idiota', 'burra', 'feia', 'otaria', 'lixo', 'vadia', 'piranha', 'fdp', 'vai se f', 'cala a boca', 'nojenta'],
      respostas: [
        ["Opa, assim não, tá? 🙂", "aqui é um cantinho de carinho"],
        ["Hmmm, não gostei 😕", "se quiser conversar com respeito, eu tô aqui"],
        ["Vou fingir que não li rsrs", "bora recomeçar com educação?"]
      ],
      botoes: ['inicio']
    },

    politica: {
      palavras: ['politica', 'lula', 'bolsonaro', 'eleicao', 'religiao', 'igreja', 'deus existe', 'partido'],
      respostas: [
        ["Política e religião eu não discuto, amore 💅", "me pergunta outra coisa"],
        ["Ai, esse assunto eu pulo rsrs", "bora de viagem?"]
      ],
      botoes: ['viagens', 'gostos']
    },


    /* planner: aquecimento primeiro (pergunta íntima), oferta só depois da resposta.
       Quem não é público não entra no ramo e segue pros destinos de sempre. */
    planner: {
      palavras: ['planner', 'agenda', 'devocional', 'organizar a casa', 'organizacao', 'checklist', 'principios da minha mae', 'fe e rotina', 'casa e fe', 'rotina da casa'],
      respostas: [
        ["Ai, posso te mostrar uma coisa que eu fiz? 🌸", "mas antes me conta: como você organiza sua semana e sua casa hoje?"],
        ["Esse é meu segredinho rsrs", "me fala: o que mais pesa na sua rotina hoje?"],
        ["Fiz um planner pensando nas mulheres que cuidam de tudo 💌", "você também sente a cabeça cheia de coisa pra lembrar?"],
        ["Allora... esse assunto é especial pra mim", "como tá sua rotina em casa, amor? bagunçada ou sob controle?"]
      ],
      pergunta: 'planner_oferta',
      botoes: ['planner_oferta', 'sobre']
    },

    planner_oferta: {
      acao: 'planner',
      respostas: [
        ["Eu te entendo, amor 🥹", "foi por isso que fiz o Planner Princípios da Minha Mãe — Casa, Fé e Rotina 2027", "30 devocionais curtinhos, planner do ano todo com letra grande, checklist da casa e controle simples do dinheiro", "R$ 27,90 no Pix, uma vez só. Pagou, recebeu na hora 💌"],
        ["Então você é das minhas 🌸", "meu planner junta casa, fé e rotina num lugar só, sem complicação", "letra grande, um passinho por dia", "tá R$ 27,90 no Pix, e chega na hora"],
        ["Ai, obrigada por me contar 💋", "olha o que eu preparei pra gente: meu Planner Princípios da Minha Mãe 2027", "devocional, casa organizada e dinheiro sob controle, tudo simples", "R$ 27,90 no Pix, uma vez só"]
      ],
      botoes: ['planner_digital', 'planner_serve', 'planner_depois']
    },

    planner_digital: {
      acao: 'planner',
      respostas: [
        ["É digital, amor 💌", "você recebe o PDF na hora do pagamento", "usa no celular ou imprime do seu jeitinho"],
        ["Digital, pra chegar rapidinho 🌸", "pagou no Pix, o planner é seu na hora"]
      ],
      botoes: ['planner_serve', 'planner_depois']
    },

    planner_serve: {
      acao: 'planner',
      respostas: [
        ["Ele foi feito pra mulher que cuida de tudo 🥹", "letra grande, sem complicação, um passinho por dia", "sem perfeição, com constância"],
        ["Se sua cabeça vive cheia, serve sim 🌸", "é pra organizar a casa, a fé e a rotina sem se esgotar"]
      ],
      botoes: ['planner_digital', 'planner_depois']
    },

    planner_depois: {
      respostas: [
        ["Tá bom, sem pressa 💌", "ele fica aqui na minha página quando você quiser", "me segue no Instagram pra gente não se perder?"],
        ["Claro, amor 🌸", "quando quiser, é só voltar aqui e me pedir o planner"]
      ],
      botoes: ['instagram', 'sobre']
    },

    /* quando nada combina */
    fallback: {
      respostas: [
        ["Hmmm, essa eu não sei te responder por aqui 🙈", "mas escolhe uma dessas aí embaixo"],
        ["Ai, não entendi direitinho rsrs", "me pergunta de outro jeito?"],
        ["Rsrs essa me pegou 😅", "quer ver minhas prévias ou saber mais de mim?"],
        ["Allora... essa eu fico te devendo", "mas olha as opções aqui 💋"],
        ["Hmm, deixa eu ver... não tenho resposta pra isso aqui", "no Telegram eu conto mais 😏"]
      ],
      botoes: ['previas', 'sobre', 'compras', 'instagram']
    }
  },

  /* ordem de prioridade quando uma frase combina com vários assuntos */
  prioridade: ['grosseria', 'explicito', 'assistente', 'encontro', 'planner', 'preco', 'invasiva', 'politica', 'previas', 'compras',
    'instagram', 'viagens', 'treino', 'gostos', 'rotina', 'sobre', 'como_esta', 'elogio', 'saudade', 'bom_dia', 'boa_tarde',
    'boa_noite', 'despedida', 'agradecimento', 'risada', 'saudacao']
};
