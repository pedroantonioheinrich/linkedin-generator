import React, { useState } from 'react';

const LinkedInExcuseGenerator = () => {
  const [targetName, setTargetName] = useState('');
  const [generatedExcuse, setGeneratedExcuse] = useState('');
  const [copied, setCopied] = useState(false);

  const excuses = [
  // --- Bloco 1: Animais e Criaturas (1-60) ---
  "fui convocado por um conselho de pombos para mediar uma disputa de território em uma estátua do centro.",
  "um esquilo roubou minha bateria e tive que negociar usando apenas nozes e promessas vazias.",
  "estava ensinando TypeScript para um cardume de sardinhas e a lógica de tipos delas é muito fluida.",
  "minha tartaruga de estimação entrou no modo 'overclock' e começou a correr pela casa, destruindo o roteador.",
  "fui recrutado por um exército de formigas para otimizar a logística de transporte de migalhas de pão.",
  "um urso panda me convenceu de que o trabalho é uma ilusão e o bambu é a única realidade.",
  "estava tentando convencer meu papagaio de que 'commit' não é um palavrão.",
  "uma lhama cuspiu no meu notebook e o hardware agora só reconhece caracteres em quíchua.",
  "fui impedido de digitar porque um enxame de abelhas decidiu que meu teclado era a nova colmeia real.",
  "um pinguim de geladeira ganhou vida e me desafiou para um duelo de xadrez que durou 72 horas.",
  "estava ajudando uma coruja a terminar o doutorado dela sobre a filosofia do 'Uhu'.",
  "um castor construiu uma represa na minha porta e estou preso no escritório desde terça-feira.",
  "fui hipnotizado por um sapo que jurava ser um Senior Dev transformado por uma maldição de código legado.",
  "um polvo roubou meu mouse e agora está fazendo multitarefa em oito monitores diferentes.",
  "estava tentando explicar o conceito de 'nuvem' para um grupo de ovelhas muito confusas.",
  "uma girafa ficou me olhando pela janela e eu me senti muito julgado para conseguir trabalhar.",
  "fui sequestrado por um circo de pulgas que precisava de um engenheiro de som para o show de amanhã.",
  "um canguru guardou meu celular na bolsa dele e se recusa a devolver até que eu pague o resgate em alfafa.",
  "estava dando suporte técnico para um lobisomem que não conseguia logar durante a lua cheia.",
  "uma foca entrou na minha sala e começou a bater palmas toda vez que eu cometia um erro de sintaxe.",
  "fui escolhido como o tradutor oficial de uma baleia jubarte que quer abrir um canal no YouTube.",
  "um morcego se pendurou no meu fone de ouvido e eu tive que ouvir sonar o dia inteiro.",
  "estava ajudando um caranguejo a andar para frente, o que desafia toda a cultura dele.",
  "uma borboleta bateu as asas no Japão e causou um tornado de bugs no meu ambiente local.",
  "um dinossauro clonado apareceu no meu jardim e tive que levá-lo para passear.",
  "estava ensinando meditação para um bicho-preguiça, mas ele foi rápido demais para mim.",
  "um guaxinim roubou minha identidade e agora está respondendo meus e-mails em meu nome.",
  "fui desafiado para uma corrida por um caracol e, por uma questão de honra, não pude ultrapassá-lo.",
  "uma água-viva me deu um choque de realidade e agora questiono minha carreira.",
  "estava tentando fazer o upload de um elefante para o S3 e o bucket transbordou.",
  "um unicórnio vomitou arco-íris no meu monitor e agora tudo parece um site dos anos 90.",
  "fui contratado como babá de um dragão bebê que tem problemas de refluxo de fogo.",
  "um mico-leão-dourado hackeou meu LinkedIn e postou que eu amo PHP.",
  "estava em uma conferência de gatos sobre como derrubar copos de água de mesas de escritório.",
  "um pavão abriu a cauda na frente da minha webcam durante uma reunião importante.",
  "fui impedido de sair de casa por um exército de patos de borracha que ganharam consciência.",
  "estava tentando convencer uma zebra de que ela não é um código de barras vivo.",
  "um camelo guardou água no meu cooler e o PC parou de funcionar.",
  "fui recrutado para o FBI (Federal Bureau of Insects) para investigar um caso de formigas operárias.",
  "um lobo-guará me pediu indicações de caminhos que não envolvessem estradas.",
  "estava ajudando um ornitorrinco a preencher o formulário de censo, mas ele nem sabe o que é.",
  "uma minhoca me desafiou para um duelo de escavação subterrânea.",
  "fui treinar meu peixe dourado para reconhecer padrões de UI, mas ele esqueceu em 3 segundos.",
  "um falcão interceptou meu Wi-Fi e levou o sinal para o topo de uma montanha.",
  "estava em uma call com um Bigfoot que reclama muito da conexão nas montanhas.",
  "um tubarão cortou os cabos submarinos só para me irritar hoje.",
  "fui eleito o 'Humano do Mês' por uma colônia de fungos no meu teclado.",
  "um touro entrou na minha loja de cristais virtual e quebrou todos os SVGs.",
  "estava tentando explicar para um dromedário que ele não pode carregar o banco de dados nas costas.",
  "um esquilo-voador pousou na minha cabeça e decidi que era um sinal para tirar um cochilo.",
  "fui convidado para o casamento de dois pombos e não podia recusar o convite.",
  "um peixe-boi me convenceu de que a vida flutua melhor sem prazos.",
  "estava ensinando CSS para um camaleão, mas ele sempre mudava a cor de fundo.",
  "um cervo ficou paralisado na frente do meu monitor e eu não quis assustá-lo.",
  "fui atacado por um enxame de notificações de um aplicativo que eu nem instalei.",
  "um porco-espinho abraçou meu roteador e agora o sinal está cheio de picos.",
  "estava tentando fazer um backup de uma baleia azul, mas o HD era pequeno demais.",
  "um vaga-lume usou código Morse para me dizer que eu precisava de férias.",
  "fui desafiado para um concurso de encarar por uma estátua de jardim.",
  "um gambá soltou um erro tão fedido no meu código que tive que evacuar o VS Code.",

  // --- Bloco 2: Ficção Científica e Paranormal (61-120) ---
  "fui abduzido por alienígenas vegetarianos que queriam minha receita de salada de batata.",
  "meu eu do futuro voltou para me dizer que se eu respondesse esse e-mail, o mundo acabaria.",
  "entrei em uma fenda espacial no meu armário e fui parar em Nárnia, mas sem Wi-Fi.",
  "minha sombra decidiu se tornar independente e agora ela que manda na minha agenda.",
  "fui recrutado para uma guerra intergaláctica contra o Império dos Espaçamentos com Tab.",
  "um fantasma começou a digitar no meu teclado e ele escreve melhor que eu.",
  "descobri que meu vizinho é um robô e passei a tarde ajudando-o a atualizar o firmware.",
  "fui transportado para uma realidade onde o JavaScript nunca foi inventado. Foi um sonho lindo.",
  "um glitch na Matrix fez com que meu café virasse suco de picles instantaneamente.",
  "minha geladeira inteligente me trancou na cozinha até que eu terminasse de comer os vegetais.",
  "fui escolhido para ser o embaixador da Terra em Marte e os marcianos são muito exigentes.",
  "um viajante do tempo roubou meu carregador de celular para carregar sua máquina do tempo.",
  "descobri que meu mouse é na verdade um comunicador interplanetário disfarçado.",
  "fui sugado por um buraco negro que se formou na minha gaveta de meias.",
  "meu roteador começou a transmitir mensagens de uma civilização subaquática perdida.",
  "fui convidado para um chá com o Homem Invisível, mas ele não apareceu (eu acho).",
  "um feitiço de um mago de nível 10 transformou todas as minhas variáveis em nomes de frutas.",
  "fui escolhido para testar um protótipo de teletransporte que me deixou com a cabeça de um hamster por 4 horas.",
  "minha Alexa começou a recitar poesia existencialista em latim e fiquei com medo de interromper.",
  "descobri que vivo em uma simulação e decidi ver até onde o lag me permitia chegar.",
  "um demônio do código legado apareceu para cobrar uma dívida de um projeto de 2005.",
  "fui recrutado pelos Men in Black para apagar a memória de um estagiário que viu demais.",
  "meu computador foi possuído pelo espírito de um monge que odeia tecnologia.",
  "fui parar em uma dimensão onde as pessoas se comunicam apenas através de dancinhas do TikTok.",
  "um asteróide de puro queijo caiu no meu jardim e tive que organizar um fondue comunitário.",
  "minha planta começou a falar e ela tem opiniões polêmicas sobre política externa.",
  "fui escolhido para ser o primeiro beta tester de um cérebro na nuvem, mas deu erro de sincronia.",
  "um super-herói aposentado me pediu ajuda para configurar o Instagram dele.",
  "descobri que minha vida é um reality show para alienígenas e entrei em greve de roteiro.",
  "fui sugado por um redemoinho de pixels e tive que lutar contra o chefão final do Windows XP.",
  "minha casa virou um ponto turístico para fantasmas vitorianos interessados em Wi-Fi.",
  "fui recrutado para impedir que um hacker vindo do ano 3000 apagasse a internet.",
  "um vampiro me pediu para desenvolver um app de delivery de sangue orgânico.",
  "descobri um portal para o paraíso dos programadores, onde todo código compila de primeira.",
  "meu espelho começou a mostrar o que eu vou comer no jantar de 2030.",
  "fui desafiado por uma IA para uma batalha de rimas sobre a complexidade de algoritmos.",
  "um cientista louco me usou como cobaia para uma máquina que traduz pensamentos em emojis.",
  "fui convidado para a festa de aniversário de uma inteligência artificial solitária.",
  "descobri que meu cachorro é um espião de outra galáxia enviado para monitorar meu consumo de pizza.",
  "fui parar em uma realidade onde os computadores são movidos a vapor e engrenagens.",
  "um oráculo me disse que se eu trabalhasse hoje, eu perderia o sorteio da Mega-Sena.",
  "minha torradeira começou a minerar Bitcoin sem minha autorização.",
  "fui recrutado para uma missão secreta de espionagem industrial em uma fábrica de unicórnios.",
  "um buraco de minhoca apareceu na minha xícara de café e agora meu café está no passado.",
  "descobri que minha família foi substituída por atores e estou tentando achar o diretor.",
  "fui escolhido para ser o novo guardião da Internet, mas perdi a chave do servidor.",
  "um duende roubou todos os meus pontos e vírgulas e agora meu código é uma frase só.",
  "fui parar em um loop de regeneração tipo Doctor Who e mudei de personalidade três vezes.",
  "minha smart TV começou a transmitir imagens do meu próprio futuro e eu não gostei do que vi.",
  "fui convidado por um extraterrestre para um duelo de 'Pedra, Papel, Tesoura, Lagarto, Spock'.",
  "um mago transformou meu mouse em um rato de verdade e agora ele fugiu com o cursor.",
  "fui recrutado para ajudar a consertar o GPS do Papai Noel fora de época.",
  "descobri que o 'Cloud' é na verdade um gigante sentado em uma montanha guardando HDs.",
  "fui desafiado por um holograma de mim mesmo para provar que eu sou o original.",
  "meu sistema de som começou a tocar músicas de uma rádio que só existe em 1950.",
  "fui parar em uma dimensão onde tudo é feito de LEGO e pisei em uma peça descalço.",
  "um alquimista tentou transformar meu processador em ouro e agora ele só esquenta.",
  "descobri que o botão 'Reset' do meu PC na verdade reseta eventos da minha vida.",
  "fui escolhido para escrever o manual de instruções para o fim do universo.",
  "minha webcam começou a filmar o passado e vi o que o antigo dono da casa fazia.",
  "fui recrutado por uma sociedade secreta de programadores que só usam cartões perfurados.",

  // --- Bloco 3: Cotidiano Absurdo (121-180) ---
  "fui confundido com um manequim de loja e tive que ficar parado por 8 horas.",
  "minha calça jeans decidiu que não queria mais ser usada e fugiu pela janela.",
  "fui convidado para ser o juiz de uma competição de quem consegue ficar mais tempo sem piscar.",
  "estava tentando bater o recorde mundial de comer gelatina com palitinhos chineses.",
  "meu vizinho começou a tocar gaita de fole às 3 da manhã e tive que montar uma banda de rock para revidar.",
  "fui preso dentro de uma caixa de papelão gigante e decidi que ali era meu novo reino.",
  "estava tentando decidir se a cor da minha parede era 'gelo' ou 'neve' e a crise durou o dia todo.",
  "minha cafeteira entrou em greve por melhores condições de grãos.",
  "fui escolhido para testar um novo tipo de sapato que anda sozinho, mas ele foi para a direção errada.",
  "estava tentando dobrar um lençol de elástico e acabei me enrolando de um jeito que precisei de ajuda profissional.",
  "fui confundido com um crítico gastronômico em um carrinho de cachorro-quente.",
  "minha escova de dentes começou a dar conselhos amorosos e eu tive que ouvir.",
  "estava tentando organizar meus ícones da área de trabalho por ordem de felicidade.",
  "fui convidado para uma reunião de condomínio que se transformou em um duelo de esgrima com cabos de vassoura.",
  "minha conexão com a internet só funciona se eu ficar equilibrado em um pé só.",
  "estava tentando entender a letra de uma música e acabei descobrindo uma mensagem subliminar sobre iogurte.",
  "fui escolhido para ser o rosto de uma campanha de 'Como não se vestir para uma entrevista'.",
  "minha sombra começou a se mover com um atraso de 2 segundos e fiquei tonto.",
  "estava tentando fazer um tutorial de culinária e acabei criando uma nova forma de vida no micro-ondas.",
  "fui confundido com um famoso DJ de EDM e tive que tocar em um casamento de desconhecidos.",
  "minha campainha começou a tocar sozinha em código Morse me pedindo para sair de casa.",
  "estava tentando bater o recorde de quanto tempo consigo equilibrar uma colher no nariz.",
  "fui convidado para ser o dublê de um ator que só faz cenas de sono.",
  "minha impressora começou a imprimir fotos de lugares que eu nunca visitei.",
  "estava tentando descobrir por que a luz da geladeira apaga e fiquei preso lá dentro.",
  "fui escolhido para testar uma nova dieta baseada apenas em alimentos da cor azul.",
  "minha meia esquerda se apaixonou pela meia direita do vizinho e elas fugiram juntas.",
  "estava tentando escrever uma carta para o meu 'eu' de 5 anos atrás pedindo desculpas.",
  "fui confundido com um guia turístico em uma cidade que eu nunca tinha visitado.",
  "minha torradeira começou a queimar o rosto de celebridades no pão.",
  "estava tentando decidir qual é o melhor tipo de colher para comer cereal.",
  "fui convidado para uma maratona de assistir tinta secar e ganhei a medalha de bronze.",
  "minha cadeira de escritório decidiu que queria ser uma cadeira de balanço e me derrubou.",
  "estava tentando aprender a falar 'silêncio' em 50 línguas diferentes.",
  "fui confundido com um instrutor de yoga e tive que improvisar posições baseadas em erros de sintaxe.",
  "minha geladeira começou a cantar ópera toda vez que eu abria a porta.",
  "estava tentando descobrir quem roubou meu iogurte e montei um laboratório de CSI na cozinha.",
  "fui escolhido para testar um travesseiro que grava sonhos, mas só gravei pesadelos com CSS.",
  "minha caneca de café favorita decidiu que agora só aceita chá.",
  "estava tentando entender por que o alfabeto está nessa ordem específica.",
  "fui confundido com um especialista em nuvens e passei a tarde descrevendo formatos de cirrus.",
  "minha TV começou a passar o canal do futuro e eu vi que o café vai acabar em 2045.",
  "estava tentando treinar minha mosca de estimação para fazer o símbolo do React.",
  "fui convidado para ser o mestre de cerimônias de um funeral de um peixinho dourado.",
  "minha mochila decidiu que estava muito pesada e se recusou a abrir.",
  "estava tentando descobrir se o tomate é fruta ou legume e a discussão interna foi intensa.",
  "fui confundido com um testador de colchões profissional e dormi por 12 horas seguidas.",
  "minha porta de entrada decidiu que só abre para quem souber a senha do dia.",
  "estava tentando aprender a tocar bateria em latas de lixo.",
  "fui escolhido para ser o primeiro humano a morar em uma casa feita inteiramente de marshmallows.",
  "minha lâmpada começou a piscar em ritmo de funk e não consegui parar de dançar.",
  "estava tentando descobrir o nome de todas as formigas do meu quintal.",
  "fui confundido com um mestre de obras e agora tenho que terminar um puxadinho.",
  "minha cortina se envolveu em um escândalo amoroso com o ventilador.",
  "estava tentando bater o recorde de quanto tempo consigo ficar sem pensar na palavra 'elefante'.",
  "fui convidado para um duelo de olhares com um gato de rua.",
  "minha pia começou a fazer barulhos que soam como críticas ao meu trabalho.",
  "estava tentando entender a lógica por trás do preço da coxinha.",
  "fui escolhido para testar um guarda-chuva que atrai chuva em vez de proteger.",
  "minha vida virou um musical de repente e tive que coreografar meu almoço.",

  // --- Bloco 4: Tecnologia e Erros Bizarrros (181-240) ---
  "meu teclado decidiu que a tecla 'Enter' agora serve para deletar tudo.",
  "fui banido da internet por um bot que não gostou da minha foto de perfil.",
  "meu mouse começou a se mover na direção oposta à que eu queria, por pura rebeldia.",
  "descobri que meu computador é movido a hamster e a rodinha quebrou.",
  "estava tentando instalar um driver para minha cafeteira e acabei deletando meu sistema operacional.",
  "fui recrutado para uma missão de limpeza de cache manual em um servidor empoeirado.",
  "meu monitor decidiu que só vai mostrar cores que começam com a letra 'V'.",
  "estava tentando explicar para o meu firewall que eu sou uma pessoa de confiança.",
  "meu HD começou a fazer barulho de pipoca e agora tenho medo de abrir.",
  "fui escolhido para ser o novo ícone do 'Lixeira' do Windows.",
  "minha webcam começou a aplicar filtros de palhaço em todas as minhas chamadas de vídeo.",
  "estava tentando otimizar meu código e acabei criando uma IA que só fala em rimas.",
  "meu fone de ouvido começou a sussurrar segredos de outros programadores.",
  "fui banido do StackOverflow por saber demais.",
  "meu notebook decidiu que só funciona se eu estiver usando um chapéu de papel alumínio.",
  "estava tentando descobrir quem é o dono do domínio 'google.com' para oferecer um preço baixo.",
  "minha bateria começou a carregar ao contrário: quanto mais eu uso, mais ela carrega (e eu estou com medo).",
  "fui recrutado para traduzir o código-fonte do universo para Python.",
  "meu cursor se apaixonou por uma propaganda lateral e não quer mais sair de lá.",
  "estava tentando fazer um deploy e acabei enviando meu histórico do navegador para o servidor de produção.",
  "minha Siri começou a me chamar de 'estagiário' e a me dar ordens.",
  "fui escolhido para ser o beta tester de um mouse que funciona com o pensamento, mas eu só penso em comida.",
  "meu Windows decidiu que hoje é feriado nacional na Microsoft e se recusa a trabalhar.",
  "estava tentando descobrir por que meu PC cheira a biscoito e descobri que o cooler é um forno.",
  "meu terminal começou a me responder com ironia e sarcasmo.",
  "fui banido do GitHub por postar um código que era muito bonito para ser verdade.",
  "meu Bluetooth começou a conectar com aparelhos de outras casas e agora estou ouvindo a TV do vizinho.",
  "estava tentando criar um app de meditação e acabei ficando estressado demais.",
  "minha placa de vídeo decidiu que só vai renderizar em 8 bits para economizar energia.",
  "fui recrutado para uma força-tarefa contra o bug do milênio de 2038.",
  "meu carregador começou a soltar faíscas que soam como aplausos.",
  "estava tentando explicar para o meu antivírus que eu não sou um vírus.",
  "meu roteador começou a piscar em código morse dizendo 'me solta'.",
  "fui escolhido para ser o novo rosto do erro 404.",
  "minha pasta 'Downloads' criou vida própria e começou a baixar o resto da internet.",
  "estava tentando fazer um overclock no meu cérebro usando apenas café e Red Bull.",
  "meu teclado começou a digitar sozinho uma fanfic sobre o Java e o C#.",
  "fui banido da Wikipedia por tentar corrigir a biografia de um pato.",
  "meu mousepad decidiu que é uma pista de patinação e o mouse não para de deslizar.",
  "estava tentando descobrir como baixar mais memória RAM e acabei caindo em um golpe de memes.",
  "minha tela de descanso começou a mostrar fotos dos meus inimigos.",
  "fui recrutado para ajudar a consertar o servidor central do destino.",
  "meu ventilador do PC começou a tocar a música do Interstellar e o PC quase decolou.",
  "estava tentando criar um algoritmo para prever o próximo meme, mas o mercado é muito volátil.",
  "minha impressora 3D começou a imprimir pequenas estátuas de mim mesmo sem eu pedir.",
  "fui escolhido para ser o testador oficial de teclados que não têm as teclas 'CTRL', 'C' e 'V'.",
  "meu HD externo começou a chorar porque eu não o ejetava com segurança.",
  "estava tentando entender por que o Python tem esse nome e acabei sendo picado por uma cobra de pelúcia.",
  "minha barra de tarefas fugiu para o topo da tela e não quer mais descer.",
  "fui banido do Discord por mandar mensagens muito rápidas para um humano.",
  "meu processador começou a filosofar sobre a vida após o desligamento.",
  "estava tentando criar um site para cães e acabei latindo para o monitor.",
  "minha lixeira começou a devolver os arquivos que eu tentava apagar.",
  "fui recrutado para uma missão de resgate de um comentário de código perdido em 1998.",
  "meu estabilizador começou a dançar conforme a música.",
  "estava tentando descobrir quem é o 'User' do meu PC.",
  "minha luz de 'Caps Lock' queimou e agora eu não sei se estou gritando ou não.",
  "fui escolhido para ser o novo som de notificação do Slack.",
  "meu cabo HDMI decidiu que agora só transmite em preto e branco para ser 'cult'.",
  "estava tentando fazer um backup da minha consciência e deu erro de espaço em disco.",

  // --- Bloco 5: Aleatoriedade Total e Surrealismo (241-300) ---
  "fui engolido por um tapete e agora vivo em uma sociedade de fiapos.",
  "minha xícara de café começou a ler a minha sorte nas borras.",
  "fui convidado para ser o novo vocalista de uma banda de silêncio.",
  "estava tentando descobrir para onde vão as meias que somem na máquina de lavar.",
  "meu relógio começou a girar para trás e agora eu tenho 15 anos de novo.",
  "fui recrutado para pintar o céu de azul porque a cor estava desbotando.",
  "minha sombra decidiu que quer ser médica e agora vive no hospital.",
  "estava tentando contar quantos grãos de arroz tem em um pacote de 1kg.",
  "fui confundido com um arbusto e um passarinho fez ninho na minha cabeça.",
  "minha voz começou a sair com o efeito de auto-tune e não consigo parar de cantar trap.",
  "estava tentando descobrir qual é o sabor da cor amarela.",
  "fui convidado para ser o mestre de obras de um castelo de areia gigante.",
  "minha mente foi trocada pela mente de um filósofo grego e agora só falo em diálogos platônicos.",
  "estava tentando aprender a voar por puro esforço de vontade.",
  "fui confundido com um semáforo e tive que ficar trocando de cor por 3 horas.",
  "minha geladeira começou a postar o que eu como no Twitter para me envergonhar.",
  "estava tentando criar uma nova língua baseada em estalos de dedo.",
  "fui recrutado para uma guerra de travesseiros profissional.",
  "minha porta decidiu que agora é uma parede e não tem mais maçaneta.",
  "estava tentando descobrir quem é o dono da lua.",
  "fui confundido com um detetive particular e tive que investigar o sumiço de uma caneta bic.",
  "minha TV começou a mostrar o que o meu vizinho está sonhando.",
  "estava tentando bater o recorde de quanto tempo consigo ficar parado como uma estátua.",
  "fui convidado para ser o novo embaixador do Reino das Nuvens.",
  "minha escova de cabelo começou a me dar conselhos de moda.",
  "estava tentando aprender a falar com as plantas e elas me mandaram calar a boca.",
  "fui confundido com um boneco de posto e tive que dançar com o vento.",
  "minha cama decidiu que hoje é dia de ficar deitado e me prendeu com o cobertor.",
  "estava tentando descobrir qual é o segredo do universo e a resposta era '43' (o 42 estava ocupado).",
  "fui recrutado para ser o novo guardião da fonte da juventude, mas ela é só um bebedouro.",
  "minha mente começou a transmitir rádio FM e não consigo desligar o volume.",
  "estava tentando aprender a fazer malabarismo com bolhas de sabão.",
  "fui confundido com um fantasma e tive que assombrar uma casa por uma noite.",
  "minha pia começou a jorrar suco de uva em vez de água.",
  "estava tentando descobrir como as pessoas conseguiam viver sem Wi-Fi na Idade Média.",
  "fui convidado para ser o novo juiz de uma competição de quem faz a melhor cara de paisagem.",
  "minha janela começou a mostrar uma paisagem da Suíça, mas eu moro em Bangu.",
  "estava tentando bater o recorde de quanto tempo consigo ficar sem piscar o olho esquerdo.",
  "fui confundido com um instrutor de mergulho em uma piscina de bolinhas.",
  "minha sombra começou a dançar tango sem mim.",
  "estava tentando descobrir quem inventou a roda e por que ela não é quadrada.",
  "fui recrutado para uma missão de exploração no fundo do meu sofá.",
  "minha mente decidiu que hoje só vai processar informações em formato de GIF.",
  "estava tentando aprender a falar com os objetos inanimados e o controle remoto me ignorou.",
  "fui confundido com um alienígena e tive que explicar o que é um meme para a NASA.",
  "minha torradeira começou a projetar filmes nas paredes da cozinha.",
  "estava tentando bater o recorde de quanto tempo consigo equilibrar um livro na cabeça enquanto pulo corda.",
  "fui convidado para ser o novo rei de uma ilha que só existe no Google Maps.",
  "minha voz começou a sair com o som de um saxofone.",
  "estava tentando descobrir para onde vai a luz quando a gente apaga a lâmpada.",
  "fui confundido com um super-herói cuja única habilidade é achar meias perdidas.",
  "minha mente começou a pensar em código assembly e estou muito confuso.",
  "estava tentando aprender a fazer origami com fatias de presunto.",
  "fui recrutado para uma missão de paz entre o ketchup e a mostarda.",
  "minha porta começou a cantar 'Welcome to the Jungle' toda vez que alguém entrava.",
  "estava tentando descobrir por que o céu é azul e acabei descobrindo que é um reflexo do Windows.",
  "fui confundido com um Papai Noel magro em pleno mês de julho.",
  "minha sombra começou a me seguir com um guarda-chuva, mesmo sem chuva.",
  "estava tentando aprender a falar baleiês por causa de um filme.",
  "fui convidado para ser o novo garoto-propaganda de uma marca de ar engarrafado.",
  "minha vida parou porque percebi que sou apenas um exemplo em um chat de IA."
];

  const generateRandomExcuse = () => {
    const randomIndex = Math.floor(Math.random() * excuses.length);
    const chosenExcuse = excuses[randomIndex];
    
    let fullExcuse = `Olá${targetName ? `, ${targetName}` : ''},`;
    fullExcuse += `\n\nAgradeço o contato. Peço desculpas pela demora em responder, mas `;
    fullExcuse += chosenExcuse;
    fullExcuse += ` Espero que compreenda. \n\nVamos marcar um café/call para [inserir data]?`;
    
    setGeneratedExcuse(fullExcuse);
    setCopied(false);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedExcuse);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.linkedinLogo}>in</div>
        <h1 style={styles.title}>Gerador de Desculpas para LinkedIn</h1>
        <p style={styles.subtitle}>Use a criatividade para ignorar seus contatos com estilo.</p>

        <div style={styles.inputGroup}>
          <label style={styles.label}>Nome do Contato:</label>
          <input
            type="text"
            value={targetName}
            onChange={(e) => setTargetName(e.target.value)}
            placeholder="Ex: Recrutador do Mal"
            style={styles.input}
          />
        </div>

        <button onClick={generateRandomExcuse} style={styles.button}>
          {generatedExcuse ? 'Gerar Outra Desculpa' : 'Gerar Desculpa Lendária'} ✨
        </button>

        {generatedExcuse && (
          <div style={styles.excuseOutput}>
            <textarea readOnly value={generatedExcuse} style={styles.textarea} />
            <button onClick={copyToClipboard} style={styles.copyButton}>
              {copied ? 'Copiado! ✅' : 'Copiar 📋'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  page: { display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', backgroundColor: '#f0f2f5', fontFamily: 'sans-serif' },
  card: { backgroundColor: '#fff', padding: '40px', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', width: '100%', maxWidth: '500px', textAlign: 'center', position: 'relative' },
  linkedinLogo: { position: 'absolute', top: '15px', left: '15px', backgroundColor: '#0a66c2', color: 'white', fontWeight: 'bold', width: '30px', height: '30px', borderRadius: '3px', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: '1.8em', color: '#0a66c2', marginBottom: '10px' },
  subtitle: { color: '#666', marginBottom: '20px' },
  inputGroup: { marginBottom: '20px', textAlign: 'left' },
  label: { display: 'block', fontWeight: 'bold', marginBottom: '5px' },
  input: { width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '4px', boxSizing: 'border-box' },
  button: { backgroundColor: '#0a66c2', color: 'white', padding: '12px 20px', border: 'none', borderRadius: '25px', fontWeight: 'bold', cursor: 'pointer', width: '100%' },
  excuseOutput: { marginTop: '20px' },
  textarea: { width: '100%', height: '120px', padding: '10px', borderRadius: '4px', border: '1px solid #ddd', backgroundColor: '#f9f9f9', marginBottom: '10px', resize: 'none' },
  copyButton: { padding: '8px 15px', border: 'none', borderRadius: '15px', backgroundColor: '#666', color: '#fff', cursor: 'pointer' }
};

export default LinkedInExcuseGenerator;