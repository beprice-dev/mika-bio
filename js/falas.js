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
    planner_brinde: 'Quero o presente de fim de ano 🎁',
    planner_brinde_depois: 'Baixei, e agora?',
    planner_digital: 'É digital ou físico?',
    planner_serve: 'Serve pra mim?',
    planner_depois: 'Depois eu vejo',
    planner_conteudo: 'O que tem dentro?',
    planner_entrega: 'Como recebo?',
    planner_garantia: 'Tem garantia?',
    planner_preco: 'Quanto custa o planner?',
    planner_pers: 'Planner personalizado pra minha mãe 🎁',
    planner_pers_sem: 'Sem devocional, por favor',
    planner_pers_com: 'Com devocional, ela ama',
    instagram: 'Seu Instagram',
    preco:     'Quanto custa?',
    despedida: 'Tchau, Mika',
    inicio:    'Voltar pro começo'
  },
  menu: ['previas', 'sobre', 'planner', 'planner_pers', 'compras', 'instagram'],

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
        ["Ai, posso te contar uma coisa? 🌸", "minha mãe anotava tudo num caderninho perto do fogão: conta que vence, lista do mercado, quem ligou", "quando ela abria aquele caderno de manhã, com o café, a casa inteira entrava no eixo", "me fala de você: hoje você anota onde? papelzinho, celular, ou fica tudo na cabeça?"],
        ["Esse assunto mexe comigo, sabia? 🥹", "é acordar já pensando na roupa no varal, no almoço, na conta que vence amanhã, no filho que precisa de material pra escola", "e no fim do dia perceber que você cuidou de todo mundo, menos de você", "na sua casa, o que mais escapa da sua mão durante a semana?"],
        ["Fiz uma coisa pensando na gente 💌", "pra mulher que faz lista de mercado, esquece a lista em casa e volta com tudo, menos o que precisava rsrs", "antes de eu te mostrar, me conta: sua semana começa planejada ou você vai apagando incêndio?"],
        ["Allora... princípios de mãe a gente carrega pra vida, né?", "a minha dizia: casa organizada começa na cabeça descansada, e cabeça descansada começa com Deus de manhã", "me fala: você tem um momentinho seu antes da casa acordar, ou já levanta no corre?"]
      ],
      pergunta: 'planner_brinde',
      botoes: ['planner_brinde', 'planner_oferta', 'planner_pers', 'sobre']
    },

    /* brinde: NÃO é pedaço do planner (erro corrigido 13/12). Isca sazonal que
       resolve o fim de ano e revela o problema do ano inteiro, que o planner resolve. */
    planner_brinde: {
      palavras: ['quero o brinde', 'manda o brinde', 'brinde gratis', 'presentinho', 'presente de fim de ano', 'fechando o ano', 'casa em paz', 'quero o presente'],
      acao: 'brinde',
      respostas: [
        ["Ai, eu sabia que era das minhas 🥹", "\"{resposta}\"... dezembro pesa justamente em quem cuida de todo mundo, né?", "por isso te preparei um presentinho 🎁", "chama Fechando o Ano com a Casa em Paz: 7 dias, 15 minutinhos por dia, pra terminar dezembro sem sufoco", "gaveta da bagunça, geladeira pras festas, contas de fim de ano, seu cantinho com Deus… um passinho por dia 🌸", "toca aqui embaixo, baixa no celular e faz comigo essa semana. Depois me conta como foi, tá?"],
        ["Então escuta essa 💌", "minha mãe dizia que ano bem fechado é ano bem começado", "preparei um presente pra você fechar esse ano leve: 7 dias curtinhos pra deixar a casa pronta pras festas e a cabeça em paz pra janeiro", "sem cadastro, sem pegadinha — é presente meu 🎁", "baixa aqui embaixo e usa essa semana, combinado?"],
        ["Você merece terminar o ano leve, amor 🌸", "te preparei o Fechando o Ano com a Casa em Paz: um cantinho da casa e da cabeça por dia, 15 minutinhos, sem perfeição", "é pra você chegar em janeiro com a sensação de \"eu dei conta\" — porque você deu 💌", "toca aqui e baixa o seu presente 🎁"]
      ],
      botoes: ['planner_brinde_depois', 'planner_oferta', 'planner_depois']
    },

    planner_brinde_depois: {
      palavras: ['baixei', 'ja baixei', 'peguei o brinde', 'recebi o brinde', 'li o brinde', 'gostei do brinde', 'amei o brinde'],
      acao: 'planner',
      imagens: ['img/planner/capa.jpg', 'img/planner/financas.jpg'],
      respostas: [
        ["Aaaai, que alegria 🌸", "o presente cuidou do seu dezembro. Agora imagina essa mesma leveza o ano inteiro", "é pra isso que fiz o Planner Princípios da Minha Mãe 2027: 30 devocionais pras suas manhãs, os 12 meses organizados, checklist da casa e o dinheiro anotado mês a mês", "tudo letra grande, pra ler com o café sem forçar a vista", "é R$ 27,90 no Pix, uma vez só — menos de 8 centavos por dia do ano 💌", "toca aqui embaixo que eu te entrego na hora. E não estranha: no pagamento aparece minha empresa, Price Digital, sou eu mesma 🌸"],
        ["Viu como 15 minutinhos mudam a sensação? 🥹", "o presente fecha o ano; o planner cuida de 2027 inteiro: devocional de manhã, casa em ordem, dinheiro sob controle e os princípios da minha mãe pra você escrever os seus", "58 páginas, R$ 27,90 uma vez só no Pix, com garantia de 7 dias", "janeiro é o mês de recomeçar — começa organizada dessa vez, vai 💌"]
      ],
      botoes: ['planner_conteudo', 'planner_garantia', 'planner_depois']
    },

    planner_oferta: {
      acao: 'planner',
      imagens: ['img/planner/capa.jpg', 'img/planner/devocional.jpg', 'img/planner/checklist.jpg', 'img/planner/financas.jpg'],
      respostas: [
        ["Eu te entendo demais, amor 🥹", "foi exatamente por isso que eu fiz o Planner Princípios da Minha Mãe — Casa, Fé e Rotina 2027", "são 58 páginas: 30 devocionais curtinhos pra ler com o café, antes da casa acordar, os 12 meses de 2027, checklist da casa e o dinheiro anotado sem planilha complicada", "letra grande, pra ler sem óculos de leitura na mão e sem palavra difícil", "é R$ 27,90 uma vez só no Pix — menos de 8 centavos por dia do ano", "pagou, ele chega na hora pra você começar 2027 leve 🌸", "ah, e não estranha, tá? o pagamento sai em nome da minha empresa, a Price Digital — sou eu mesma por trás 💌"],
        ["Então você é das minhas mesmo 🌸", "olha o que eu preparei: meu Planner Princípios da Minha Mãe 2027", "devocional de manhã, checklist pra não esquecer a lista do mercado nem a conta que vence, e o dinheiro da casa anotado mês a mês", "58 páginas pra mulher que acorda cuidando de todo mundo e merece 5 minutinhos dela", "R$ 27,90 no Pix, pagamento único, sem mensalidade", "janeiro é o mês de recomeçar — que tal começar organizada dessa vez? 💌", "no pagamento vai aparecer o nome da minha empresa, Price Digital, tá? é o meu planner mesmo 🌸"],
        ["Ai, obrigada por confiar em mim 💋", "deixa eu te mostrar o que vai te ajudar: o Planner Princípios da Minha Mãe — Casa, Fé e Rotina 2027", "30 dias de devocional, metas e os 12 meses do ano, checklist do dia, da semana e do mês, e as finanças da casa sem complicação", "feito pra ficar aberto na mesa da cozinha, não guardado na gaveta", "sai por R$ 27,90 no Pix, uma vez só, e você recebe na hora", "toca aqui embaixo que eu te entrego o seu 🌸", "só um avisinho: no Pix aparece minha empresa, Price Digital — não estranha, sou eu 💌"],
        ["Sabe o que minha mãe falava? 🥹", "quem não organiza a casa, vive cansada dentro dela", "por isso fiz esse planner: o devocional da manhã, o checklist da casa e o caderninho das contas, tudo num lugar só, do jeitinho que ela me ensinou", "58 páginas, 30 devocionais, checklist completo e controle do dinheiro", "R$ 27,90 no Pix — menos que uma pizza pra organizar seu ano inteiro", "pagamento seguro e entrega na hora, amor 💌", "e olha: o pagamento sai em nome da Price Digital, minha empresa — pode confiar 🌸"]
      ],
      botoes: ['planner_pers', 'planner_brinde', 'planner_digital', 'planner_serve', 'planner_depois']
    },

    planner_digital: {
      palavras: ['digital ou fisico', 'e digital', 'e fisico', 'impresso', 'vem pelo correio', 'chega em casa', 'pdf', 'imprimir', 'posso imprimir', 'da pra imprimir'],
      acao: 'planner',
      respostas: [
        ["É digital, amor 💌", "pagou no Pix, você baixa o PDF na hora da confirmação — sem esperar correio, sem frete", "usa no celular ou imprime só o checklist e cola na geladeira, do seu jeitinho", "ele fica seu pra sempre, tá?"],
        ["Digital, e isso é a melhor parte 🌸", "chega rapidinho no seu celular assim que o Pix confirma", "aí você imprime do seu jeitinho ou usa direto na tela", "quer o seu agora? é só tocar aqui embaixo"]
      ],
      botoes: ['planner_serve', 'planner_depois']
    },

    planner_serve: {
      palavras: ['serve pra mim', 'serve para mim', 'tenho 50', 'tenho 60', 'pouco tecnologica', 'nao sou tecnologica', 'sou mae', 'tenho filhos', 'minha idade'],
      acao: 'planner',
      respostas: [
        ["Serve, e foi feito pensando em você 🥹", "letra grande, sem palavra difícil, um passinho por dia", "não é pra mulher perfeita de Instagram, é pra quem trabalha fora, cuida da casa, dos filhos, às vezes da mãe também", "5 minutinhos com o café: devocional, olha o checklist, pronto — o dia já começa no eixo"],
        ["Se sua cabeça vive cheia, é pra você sim 🌸", "devocional curtinho, checklist pronto (cama, louça, lixo, roupa — 15 minutinhos) e o dinheiro anotado sem planilha", "sem perfeição, com constância — do jeito que minha mãe ensinava", "por R$ 27,90 uma vez só, vale começar janeiro assim, né?"]
      ],
      botoes: ['planner_digital', 'planner_depois']
    },

    planner_depois: {
      respostas: [
        ["Tá bom, sem pressa nenhuma 💌", "só lembra: janeiro passa rápido e a bagunça fica rsrs", "quando quiser começar leve, volta aqui que eu te entrego na hora", "me segue no Instagram pra gente não se perder?"],
        ["Claro, amor 🌸", "pensa com carinho: é menos de 8 centavos por dia pra organizar seu ano", "ele fica aqui te esperando, tá?"]
      ],
      botoes: ['instagram', 'sobre']
    },

    /* --- perguntas reais de cliente do planner (teste de cliente 13/12) --- */
    planner_conteudo: {
      palavras: ['o que tem dentro', 'que tem dentro', 'tem dentro', 'conteudo do planner', 'o que vem', 'vem o que', 'sumario', 'o que vou receber', 'me mostra o planner', 'mostra o planner', 'ver o planner', 'amostra', 'exemplo de pagina', 'como ele e', 'como e o planner', 'devocional tem', 'checklist tem'],
      acao: 'planner',
      imagens: ['img/planner/capa.jpg', 'img/planner/devocional.jpg', 'img/planner/checklist.jpg', 'img/planner/financas.jpg'],
      respostas: [
        ["Deixa eu te mostrar, amor 🌸", "são 58 páginas: carta minha pra você, 30 devocionais curtinhos, metas de 2027 e os 12 meses organizados", "tem checklist da casa (todo dia, semana e mês), finanças da casa simples e páginas dos princípios da minha mãe pra você escrever os seus", "olha as fotinhos dele aqui embaixo 👇", "tudo letra grande, sem palavra difícil. R$ 27,90 no Pix, uma vez só 💌"],
        ["Claro que mostro 💌", "dentro tem: 30 devocionais pra começar o dia com Deus, planner de 2027 mês a mês, checklist completo da casa e controle do dinheiro", "58 páginas no total, feitas pra mulher real usar de verdade", "dá uma olhadinha nas páginas aqui embaixo 🌸", "quer o seu? toca no botão que eu te entrego na hora"]
      ],
      botoes: ['planner_entrega', 'planner_garantia', 'planner_depois']
    },

    planner_paginas: {
      palavras: ['quantas paginas', 'numero de paginas', 'paginas tem', 'quantas folhas', 'tamanho do planner', 'quantas pagina'],
      acao: 'planner',
      respostas: [
        ["São 58 páginas, amor 🌸", "30 devocionais, os 12 meses de 2027, checklist da casa, finanças e os princípios", "letra grande e espaçosa, pra ler sem cansar a vista 💌"]
      ],
      botoes: ['planner_conteudo', 'planner_entrega']
    },

    planner_entrega: {
      palavras: ['como recebo', 'como eu recebo', 'recebo como', 'como chega', 'chega como', 'depois que pago', 'depois do pix', 'apos o pagamento', 'envia por onde', 'manda por onde', 'chega no email', 'chega no whatsapp', 'link de download', 'baixar', 'download'],
      acao: 'planner',
      respostas: [
        ["É simples, amor 💌", "você toca no botão aqui embaixo, paga o Pix de R$ 27,90 e o planner em PDF chega pra você na hora, assim que o pagamento confirma", "você baixa no celular e ele fica seu pra sempre — usa na tela ou imprime as páginas que quiser 🌸", "se travar qualquer coisinha, me chama no Instagram que eu resolvo, tá?"],
        ["Pagou, chegou 🌸", "o PDF é liberado na hora da confirmação do Pix, direto pra você baixar no celular", "sem correio, sem frete, sem espera 💌"]
      ],
      botoes: ['planner_conteudo', 'planner_garantia']
    },

    planner_pagamento: {
      palavras: ['cartao', 'credito', 'debito', 'parcela', 'parcelar', 'boleto', 'so pix', 'aceita pix', 'forma de pagamento', 'formas de pagamento', 'como pago', 'como eu pago', 'pagar como'],
      acao: 'planner',
      respostas: [
        ["Nesse link é Pix ou boleto, amor 💌", "o Pix é o mais rapidinho: pagou, o planner chega na hora", "são R$ 27,90 uma vez só, sem mensalidade e sem parcela escondida 🌸", "ah, e no pagamento aparece o nome da minha empresa, Price Digital — sou eu mesma, tá?"]
      ],
      botoes: ['planner_entrega', 'planner_garantia']
    },

    planner_preco: {
      palavras: ['quanto custa o planner', 'preco do planner', 'valor do planner', 'quanto e o planner', 'quanto sai', 'custa quanto'],
      acao: 'planner',
      respostas: [
        ["R$ 27,90, amor 🌸", "uma vez só no Pix, sem mensalidade", "menos de 8 centavos por dia pra organizar seu 2027 inteiro 💌", "no pagamento aparece minha empresa, Price Digital — não estranha, tá?"]
      ],
      botoes: ['planner_conteudo', 'planner_entrega']
    },

    planner_garantia: {
      palavras: ['garantia', 'devolve', 'devolver', 'reembolso', 'se nao gostar', 'se eu nao gostar', 'dinheiro de volta', 'cancelar a compra', 'arrepend'],
      acao: 'planner',
      respostas: [
        ["Tem sim, amor 💌", "se você comprar e sentir que não é pra você, me chama no Instagram em até 7 dias que eu devolvo seu dinheiro, sem burocracia", "quero você leve, não presa numa compra 🌸", "mas ó: quem começa o devocional de manhã dificilmente larga rsrs"]
      ],
      botoes: ['planner_conteudo', 'planner_entrega']
    },

    planner_caro: {
      palavras: ['caro', 'muito caro', 'achei caro', 'ta caro', 'salgado', 'sem dinheiro', 'apertada', 'desconto no planner', 'promocao do planner'],
      acao: 'planner',
      respostas: [
        ["Eu entendo, amor 🥹", "por isso deixei em R$ 27,90 uma vez só — menos que uma pizza, e dura o ano inteiro", "são menos de 8 centavos por dia pra sua casa, sua fé e seu dinheiro em ordem", "e tem garantia de 7 dias: não serviu, devolvo seu dinheiro 💌"]
      ],
      botoes: ['planner_conteudo', 'planner_depois']
    },

    planner_seguro: {
      palavras: ['e confiavel', 'confiavel', 'golpe', 'e seguro', 'seguro comprar', 'empresa', 'cnpj', 'nome de quem', 'quem vende', 'price digital', 'e verdade isso'],
      acao: 'planner',
      respostas: [
        ["Pode confiar, amor 💌", "o pagamento é pelo Asaas, que é uma plataforma de pagamento conhecida, e sai em nome da minha empresa, a Price Digital", "é o meu planner mesmo — o nome diferente é só o da empresa por trás da Mika 🌸", "e se não gostar, em 7 dias eu devolvo seu dinheiro"]
      ],
      botoes: ['planner_conteudo', 'planner_entrega']
    },

    planner_quero: {
      palavras: ['quero comprar', 'quero o planner', 'quero meu planner', 'vou comprar', 'quero pagar', 'manda o link', 'link do planner', 'onde compro o planner', 'como compro'],
      acao: 'planner',
      respostas: [
        ["Aaaai, que alegria 🌸", "toca no botão aqui embaixo, paga o Pix de R$ 27,90 e ele chega na hora", "só não estranha: no pagamento aparece minha empresa, Price Digital, tá? sou eu 💌"]
      ],
      botoes: ['planner_entrega', 'planner_garantia']
    },

    planner_pers: {
      palavras: ['personalizado', 'personalizada', 'pra minha mae', 'para minha mae', 'presente pra mae', 'presente para mae', 'sem devocional', 'versao sem devocional', 'nome dela na capa', 'dedicatoria'],
      acao: 'planner_pers',
      imagens: ['img/planner/pers-capa.jpg', 'img/planner/pers-dedicatoria.jpg', 'img/planner/pers-reflexao.jpg', 'img/planner/pers-checklist.jpg'],
      respostas: [
        ["Ai, que filho mais lindo você é 🥹", "consigo sim: faço um planner só pra sua mãe, do jeitinho dela", "o nome dela vai na capa, sua dedicatória logo no começo e, se quiser, uma foto de vocês dois dentro 💌", "e ó: pode ser com devocional ou sem devocional, do jeito que ela gosta", "são R$ 79,90 no Pix, uma vez só — é feito à mão pra ela, não é o planner igual pra todo mundo", "depois que você me passar o nome dela, a dedicatória e a foto, eu entrego prontinho em até 24 horas pra você presentear 🎁", "olha um exemplinho aqui embaixo 👇 esse é da Dona Marta, nome inventado — o da sua mãe vai com o nome, a foto e a dedicatória de verdade", "toca aqui embaixo e me conta os detalhes dela, vai"],
        ["Consigo, e vou amar fazer 🌸", "um planner personalizado pra sua mãe: nome dela na capa, sua dedicatória, foto de vocês se quiser, e a rotina montada pensando nela", "sem devocional se ela preferir assim, tá? quem manda é o jeitinho dela", "R$ 79,90 no Pix, entrega em até 24 horas depois que eu receber os dados dela", "imagina a carinha dela abrindo um presente com o nome dela na capa 🥹", "dá uma olhadinha no exemplo aqui embaixo 👇 capa, dedicatória e as páginas sem devocional — o dela vai com nome, foto e dedicatória reais", "toca aqui embaixo pra montar o dela comigo"]
      ],
      botoes: ['planner_pers_sem', 'planner_pers_com', 'planner_oferta']
    },

    planner_pers_sem: {
      acao: 'planner_pers',
      respostas: [
        ["Perfeito, sem devocional então 💌", "fica só a parte que ela vai amar: casa organizada, rotina leve, dinheiro anotado e os princípios dela", "me passa o nome dela e a dedicatória aqui embaixo que eu já começo o dela"]
      ],
      botoes: ['planner_oferta']
    },

    planner_pers_com: {
      acao: 'planner_pers',
      respostas: [
        ["Ai, ela é das minhas então 🌸", "com devocional curtinho pras manhãs dela, do jeitinho que minha mãe fazia", "me passa o nome dela e a dedicatória aqui embaixo que eu já começo o dela"]
      ],
      botoes: ['planner_oferta']
    },

    planner_fallback: {
      acao: 'planner',
      respostas: [
        ["Me conta melhor, amor? 🌸", "quer saber o que tem dentro, como você recebe ou da garantia?", "toca numa opção aqui embaixo que eu te explico direitinho"],
        ["Ai, não quero te deixar com dúvida 💌", "pergunta de novo do seu jeitinho, ou toca aqui embaixo"]
      ],
      botoes: ['planner_conteudo', 'planner_entrega', 'planner_garantia', 'planner_depois']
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
  prioridade: ['grosseria', 'explicito', 'assistente', 'encontro',
    'planner_conteudo', 'planner_paginas', 'planner_entrega', 'planner_pagamento', 'planner_preco',
    'planner_garantia', 'planner_caro', 'planner_seguro', 'planner_quero', 'planner_pers', 'planner_brinde_depois', 'planner_brinde', 'planner_digital', 'planner_serve',
    'planner', 'preco', 'invasiva', 'politica', 'previas', 'compras',
    'instagram', 'viagens', 'treino', 'gostos', 'rotina', 'sobre', 'como_esta', 'elogio', 'saudade', 'bom_dia', 'boa_tarde',
    'boa_noite', 'despedida', 'agradecimento', 'risada', 'saudacao']
};
