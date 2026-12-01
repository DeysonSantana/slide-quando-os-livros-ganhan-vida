/**
 * Dados completos dos 19 momentos (00 a 18) do espetáculo
 * "Quando os Livros Ganham Vida: O Musical" — Versão 3 (Canvas Coeso + Vídeos Integrados)
 */
window.SLIDES_DATA = [
  {
    "id": 0,
    "orderLabel": "00",
    "chapter": "Pré-Abertura",
    "title": "Preparem-se: O Espetáculo Vai Começar!",
    "subtitle": "Chamada inicial e acolhimento da plateia antes da abertura das cortinas",
    "badge": "PRÉ-ABERTURA",
    "type": "curtain-video",
    "image": "assets/images/01-capa-oficial.jpg",
    "accentColor": "#f5c542",
    "particles": "gold",
    "stageTexts": {
      "eyebrow": "CHAMADA INICIAL • PLATEIA EM SILÊNCIO",
      "headline": "As luzes vão se apagar para que a imaginação se acenda",
      "leadQuote": "“Feche por instantes a correria do mundo lá fora: uma grande história está prestes a abrir suas páginas.”",
      "narration": "Agradecemos a presença das famílias, educadores e convidados. Em instantes, cada turma subirá ao palco para dar voz, cor e movimento às obras que marcaram nossa infância.",
      "highlights": [
        {
          "icon": "🔕",
          "text": "Silencie seu celular e entregue-se por completo à magia do teatro."
        },
        {
          "icon": "📖",
          "text": "Prepare o coração para reencontrar poemas, fábulas e personagens inesquecíveis."
        },
        {
          "icon": "👏",
          "text": "Seu aplauso é o combustível que faz cada criança brilhar no palco."
        }
      ],
      "closingTag": "✨ Em instantes, o espetáculo vai começar!"
    },
    "video": {
      "id": "pre-abertura",
      "youtubeId": "lJZnaVH7-JE",
      "url": "https://youtu.be/lJZnaVH7-JE",
      "title": "Vídeo de Chamada: Preparem-se!",
      "durationLabel": "Pré-Show",
      "durationSeconds": 0,
      "cueNote": "Disparar com som ambiente alto para acomodar o público. Ao concluir, avançar para a Capa Oficial (Slide 01)."
    },
    "operatorCue": {
      "audioChannel": "P.A. da Casa (Volume Alto)",
      "stageDirection": "Luzes da plateia em meia-luz; cortinas fechadas.",
      "nextHint": "Slide 01: Capa Oficial do Espetáculo"
    },
    "didactic": {
      "headline": "Bem-vindos ao Teatro Literário!",
      "summary": "Momento de transição entre o cotidiano e o universo mágico dos livros. O aviso sonoro prepara crianças e famílias para vivenciarem cada história com atenção e encantamento.",
      "authorInfo": "Cada turma é uma história e conta uma história.",
      "quote": "“Um livro aberto é um cérebro que fala; fechado, um amigo que espera.” — Provérbio",
      "interactiveWidget": {
        "kind": "checklist",
        "title": "Preparativos da Plateia",
        "instruction": "Clique para marcar os combinados antes de abrir as cortinas:",
        "items": [
          {
            "label": "Celulares no modo silencioso para não interromper a magia",
            "icon": "🔕"
          },
          {
            "label": "Abrir os olhos e a imaginação para viajar pelos livros",
            "icon": "✨"
          },
          {
            "label": "Preparar as mãos para aplaudir cada turma com carinho",
            "icon": "👏"
          }
        ]
      }
    },
    "defaultMediaView": "video",
    "theme": {
      "bgStart": "#1b0812",
      "bgEnd": "#090c1c",
      "borderTint": "rgba(245, 197, 66, 0.45)"
    }
  },
  {
    "id": 1,
    "orderLabel": "01",
    "chapter": "Abertura",
    "title": "Capa Oficial: Quando os Livros Ganham Vida",
    "subtitle": "O Musical — Espetáculo Literário Escolar",
    "badge": "CAPA OFICIAL",
    "type": "artwork",
    "image": "assets/images/01-capa-oficial.jpg",
    "accentColor": "#f5c542",
    "particles": "gold",
    "stageTexts": {
      "eyebrow": "ESPETÁCULO LITERÁRIO • CAPA OFICIAL",
      "headline": "Cada turma é uma história — e hoje todas ganham vida!",
      "leadQuote": "“Quando abrimos um livro com afeto, as palavras deixam o papel e começam a dançar diante dos nossos olhos.”",
      "narration": "Este musical celebra o encontro entre a escola, a literatura brasileira, os clássicos infantis e a música popular. Uma viagem construída a muitas mãos pelos nossos alunos.",
      "highlights": [
        {
          "icon": "🎭",
          "text": "7 atos cênicos reunindo teatro, declamação poética, dança e música."
        },
        {
          "icon": "📚",
          "text": "Dos contos tradicionais às páginas de Lobato, Mauricio, Ziraldo, Cecília, Drummond e Jorge Amado."
        },
        {
          "icon": "🌟",
          "text": "Um tributo ao poder transformador da leitura na infância."
        }
      ],
      "closingTag": "✨ Sejam bem-vindos ao mundo onde os livros ganham vida!"
    },
    "video": null,
    "operatorCue": {
      "audioChannel": "Trilha Instrumental Suave",
      "stageDirection": "Imagem fixa no telão durante a entrada do público e apresentação da direção.",
      "nextHint": "Slide 02: Vídeo de Abertura Mar / Oceano (2:14)"
    },
    "didactic": {
      "headline": "O Fio Condutor do Espetáculo",
      "summary": "Nosso espetáculo celebra grandes obras da literatura infantil, da poesia brasileira e da música popular, mostrando como cada turma dá vida às páginas de um livro.",
      "authorInfo": "7 atos temáticos integrando teatro, dança, poesia e música.",
      "quote": "“Cada turma é uma história e conta uma história.”",
      "interactiveWidget": {
        "kind": "journey-map",
        "title": "Mapa Interativo dos 7 Atos",
        "instruction": "Clique em qualquer ato abaixo para navegar diretamente para a cena:",
        "acts": [
          {
            "label": "1. Abertura & Mar",
            "targetIndex": 2,
            "icon": "🌊"
          },
          {
            "label": "2. Biblioteca & Clássicos",
            "targetIndex": 4,
            "icon": "🏰"
          },
          {
            "label": "3. Sítio do Picapau",
            "targetIndex": 6,
            "icon": "🌽"
          },
          {
            "label": "4. Turma da Mônica",
            "targetIndex": 7,
            "icon": "🍉"
          },
          {
            "label": "5. Maluquinho & Leitura",
            "targetIndex": 12,
            "icon": "🍲"
          },
          {
            "label": "6. Cecília & Drummond",
            "targetIndex": 14,
            "icon": "🌸"
          },
          {
            "label": "7. Jorge Amado & A Banda",
            "targetIndex": 16,
            "icon": "🎺"
          }
        ]
      }
    },
    "defaultMediaView": "art",
    "theme": {
      "bgStart": "#1c0813",
      "bgEnd": "#080d22",
      "borderTint": "rgba(245, 197, 66, 0.48)"
    }
  },
  {
    "id": 2,
    "orderLabel": "02",
    "chapter": "Abertura",
    "title": "Vídeo & Cenário de Abertura: Mar / Oceano",
    "subtitle": "Imersão poética e visual de abertura do espetáculo",
    "badge": "ABERTURA • 2:14",
    "type": "artwork-video",
    "image": "assets/images/02-abertura-mar-oceano.jpg",
    "accentColor": "#38bdf8",
    "particles": "ocean",
    "stageTexts": {
      "eyebrow": "ATO I • MAR DE HISTÓRIAS (02:14)",
      "headline": "Navegar pelos livros é descobrir um oceano inteiro dentro de nós",
      "leadQuote": "“Assim como o mar se abre diante do olhar de quem ousa navegar, cada livro abre caminhos de luz, fé e esperança.”",
      "narration": "A travessia começa nas águas profundas da sensibilidade. Entre ondas e claridade, a arte prepara a mente e o coração para a grande jornada literária desta noite.",
      "highlights": [
        {
          "icon": "🌊",
          "text": "Cada onda traz o movimento contínuo do aprender e do sonhar."
        },
        {
          "icon": "✨",
          "text": "A luz no horizonte simboliza o conhecimento que ilumina os passos."
        },
        {
          "icon": "⏱️",
          "text": "Sequência de abertura sincronizada com duração oficial de 02:14."
        }
      ],
      "closingTag": "🌊 Que comecem as águas da imaginação!"
    },
    "video": {
      "id": "abertura-mar",
      "youtubeId": "z2ns-Jk5A5s",
      "url": "https://youtu.be/z2ns-Jk5A5s",
      "title": "Vídeo de Abertura: Mar / Oceano",
      "durationLabel": "02:14",
      "durationSeconds": 134,
      "cueNote": "Execução com duração cravada de 2:14. Após o vídeo, manter a cena fixa para a transição solene."
    },
    "operatorCue": {
      "audioChannel": "P.A. da Casa (Vídeo 2:14) -> Microfones Palco",
      "stageDirection": "Executar vídeo de 2:14 na íntegra; luz azul/dourada no palco na sequência.",
      "nextHint": "Slide 03: Abertura Oficial — O Mundo dos Livros"
    },
    "didactic": {
      "headline": "Um Oceano de Possibilidades",
      "summary": "Assim como as ondas do mar nos convidam a navegar por novos horizontes, a leitura e a arte levam o estudante além das fronteiras da sala de aula, despertando fé, sensibilidade e coragem.",
      "authorInfo": "Bloco de abertura com duração sincronizada de 2 min 14 seg (e opção de 4 min para solo).",
      "quote": "“Navegar é preciso; viver não é preciso.” — Fernando Pessoa",
      "interactiveWidget": {
        "kind": "timer-cue",
        "title": "Cronômetro Cênico de Abertura",
        "instruction": "Controle de minutagem exata para ensaios e operação de palco:",
        "presets": [
          {
            "label": "Abertura Mar (2:14)",
            "seconds": 134
          },
          {
            "label": "Restante / Cena (2:14)",
            "seconds": 134
          },
          {
            "label": "Solo Completo (4:00)",
            "seconds": 240
          }
        ]
      }
    },
    "defaultMediaView": "art",
    "theme": {
      "bgStart": "#071b2e",
      "bgEnd": "#060c1d",
      "borderTint": "rgba(56, 189, 248, 0.45)"
    }
  },
  {
    "id": 3,
    "orderLabel": "03",
    "chapter": "Abertura",
    "title": "Abertura Oficial: O Mundo dos Livros",
    "subtitle": "Quando os livros se abrem, o palco se ilumina",
    "badge": "ABERTURA OFICIAL",
    "type": "artwork",
    "image": "assets/images/03-abertura-mundo-dos-livros.jpg",
    "accentColor": "#fbbf24",
    "particles": "gold",
    "stageTexts": {
      "eyebrow": "ATO I • ABERTURA OFICIAL",
      "headline": "Os livros só mudam o mundo porque antes mudam as pessoas",
      "leadQuote": "“Entre duas capas de papel mora o universo inteiro — basta uma criança curiosa para fazê-lo respirar.”",
      "narration": "A escola é o lugar onde a palavra se encontra com o afeto. Hoje, nossas turmas convidam você a enxergar a leitura não apenas como dever, mas como festa, descoberta e encontro.",
      "highlights": [
        {
          "icon": "🎨",
          "text": "Imaginação: letras impressas que se transformam em castelos e personagens."
        },
        {
          "icon": "💛",
          "text": "Empatia: a chance de sentir o mundo pelo olhar do outro."
        },
        {
          "icon": "🗣️",
          "text": "Expressão: a coragem de cada estudante para contar a própria história."
        }
      ],
      "closingTag": "📚 Abrimos oficialmente as páginas do nosso espetáculo!"
    },
    "video": null,
    "operatorCue": {
      "audioChannel": "Microfones de Palco + Trilha Suave",
      "stageDirection": "Fala de acolhimento da coordenação/direção e abertura narrativa.",
      "nextHint": "Slide 04: Cena 1 — A Menina na Biblioteca"
    },
    "didactic": {
      "headline": "Por que os Livros Ganham Vida?",
      "summary": "Quando uma criança abre um livro, palavras impressas se transformam em personagens, castelos, sons e emoções. Nesta cena, celebramos os três pilares que dão vida à leitura na escola.",
      "authorInfo": "Lema pedagógico: Cada turma é uma história e conta uma história.",
      "quote": "“Os livros não mudam o mundo, quem muda o mundo são as pessoas. Os livros só mudam as pessoas.” — Mário Quintana",
      "interactiveWidget": {
        "kind": "flip-cards",
        "title": "Os 3 Poderes da Leitura (Clique para virar)",
        "cards": [
          {
            "front": "🎨 Imaginação",
            "back": "Transforma letras em cenários vivos, cores, castelos e universos inteiros dentro da mente."
          },
          {
            "front": "💛 Empatia",
            "back": "Permite sentir o mundo pelos olhos de outros personagens, tempos e culturas."
          },
          {
            "front": "🗣️ Expressão",
            "back": "Amplia o vocabulário, a criatividade e a confiança para contar a própria história."
          }
        ]
      }
    },
    "defaultMediaView": "art",
    "theme": {
      "bgStart": "#181028",
      "bgEnd": "#090b1a",
      "borderTint": "rgba(251, 191, 36, 0.45)"
    }
  },
  {
    "id": 4,
    "orderLabel": "04",
    "chapter": "Contos Clássicos",
    "title": "Cena 1: A Menina na Biblioteca",
    "subtitle": "O despertar da curiosidade entre estantes e páginas mágicas",
    "badge": "CENA 1",
    "type": "artwork",
    "image": "assets/images/04-a-menina-na-biblioteca.jpg",
    "accentColor": "#f59e0b",
    "particles": "gold",
    "stageTexts": {
      "eyebrow": "ATO II • O PORTAL DA BIBLIOTECA",
      "headline": "Uma biblioteca não guarda silêncio — guarda aventuras esperando voz",
      "leadQuote": "“De um único livro aberto na mesa surgem caravelas no céu, balões coloridos e castelos dourados.”",
      "narration": "Diante das estantes antigas, uma jovem leitora descobre que não precisa de passaporte para cruzar mares e séculos: basta virar a próxima folha com o coração atento.",
      "highlights": [
        {
          "icon": "⛵",
          "text": "Cada livro escolhido pela estante é um convite para navegar sem sair do lugar."
        },
        {
          "icon": "🎈",
          "text": "A curiosidade infantil eleva sonhos mais alto que qualquer balão."
        },
        {
          "icon": "🏰",
          "text": "É aqui que os primeiros personagens saem do papel para encontrar a plateia."
        }
      ],
      "closingTag": "✨ Vire a página: os clássicos estão chegando!"
    },
    "video": null,
    "operatorCue": {
      "audioChannel": "Trilha Mágica Baixa + Microfones",
      "stageDirection": "Entrada da personagem principal descobrindo os livros na biblioteca.",
      "nextHint": "Slide 05: Cena 2 — Os Três Porquinhos"
    },
    "didactic": {
      "headline": "A Biblioteca Como Portal de Aventuras",
      "summary": "Nesta primeira cena dramática, a menina encontra um livro luminoso e percebe que cada história guardada na biblioteca é uma viagem de navio, balão ou castelo encantado.",
      "authorInfo": "Introdução cênica que conecta todos os blocos literários seguintes.",
      "quote": "“Sempre imaginei que o paraíso fosse uma espécie de biblioteca.” — Jorge Luis Borges",
      "interactiveWidget": {
        "kind": "magic-book",
        "title": "Folheie o Livro Mágico da Biblioteca",
        "pages": [
          {
            "title": "Capítulo I — O Convite",
            "text": "Tudo começa com a curiosidade: escolher um livro pela capa, abrir a primeira página e deixar o silêncio da biblioteca virar música."
          },
          {
            "title": "Capítulo II — O Encanto",
            "text": "Das páginas saltam caravelas, balões coloridos e castelos. Ler é viajar sem sair do lugar."
          },
          {
            "title": "Capítulo III — O Encontro",
            "text": "Logo os personagens clássicos ganham voz e entram no palco para contar suas próprias histórias!"
          }
        ]
      }
    },
    "defaultMediaView": "art",
    "theme": {
      "bgStart": "#1e1209",
      "bgEnd": "#0c0a18",
      "borderTint": "rgba(245, 158, 11, 0.45)"
    }
  },
  {
    "id": 5,
    "orderLabel": "05",
    "chapter": "Contos Clássicos",
    "title": "Cena 2: Os Três Porquinhos",
    "subtitle": "Fábula clássica sobre planejamento, dedicação e cooperação",
    "badge": "CENA 2",
    "type": "artwork",
    "image": "assets/images/05-os-tres-porquinhos.jpg",
    "accentColor": "#fb7185",
    "particles": "petals",
    "stageTexts": {
      "eyebrow": "ATO II • CONTOS CLÁSSICOS",
      "headline": "O capricho e a união constroem abrigos que nenhum vento derruba",
      "leadQuote": "“Entre palha, madeira e tijolos, aprendemos cedo que aquilo que fazemos com paciência permanece firme.”",
      "narration": "Um dos contos mais queridos da infância ganha vida no palco para ensinar, com muita alegria, o valor do planejamento, do esforço compartilhado e da solidariedade entre irmãos.",
      "highlights": [
        {
          "icon": "🌾",
          "text": "A pressa da casa de palha lembra que atalhos fáceis nem sempre resistem aos desafios."
        },
        {
          "icon": "🪵",
          "text": "A casa de madeira mostra a importância de buscar equilíbrio e cuidado."
        },
        {
          "icon": "🧱",
          "text": "A casa de tijolos prova que dedicação e união protegem toda a família."
        }
      ],
      "closingTag": "🐷 Quem constrói com amor e paciência vence qualquer sopro!"
    },
    "video": null,
    "operatorCue": {
      "audioChannel": "Trilha Infantil / Efeitos Sonoros",
      "stageDirection": "Apresentação das crianças caracterizadas com as três casinhas.",
      "nextHint": "Slide 06: Cena 3 — Sítio do Picapau Amarelo"
    },
    "didactic": {
      "headline": "Lições da Fábula para a Vida",
      "summary": "O conto tradicional 'Os Três Porquinhos' ensina às crianças, de forma lúdica, a diferença entre fazer algo com pressa e construir algo sólido com dedicação e união.",
      "authorInfo": "Conto popular europeu imortalizado na literatura infantil mundial.",
      "quote": "“A união e a paciência constroem abrigos que nenhum vento derruba.”",
      "interactiveWidget": {
        "kind": "tabs",
        "title": "Explore as 3 Casinhas da História",
        "tabs": [
          {
            "label": "🌾 Casa de Palha",
            "heading": "Rapidez sem planejamento",
            "body": "Construída às pressas para sobrar mais tempo de brincadeira imediata, mas não resiste ao primeiro sopro forte do desafio."
          },
          {
            "label": "🪵 Casa de Madeira",
            "heading": "Esforço intermediário",
            "body": "Mais firme que a palha, porém ainda vulnerável. Mostra a importância de buscar qualidade e cuidado no que fazemos."
          },
          {
            "label": "🧱 Casa de Tijolos",
            "heading": "Dedicação e Cooperação",
            "body": "Exigiu trabalho paciente e atenção aos detalhes — e no final acolheu e protegeu todos os irmãos juntos!"
          }
        ]
      }
    },
    "defaultMediaView": "art",
    "theme": {
      "bgStart": "#1e1416",
      "bgEnd": "#0b111e",
      "borderTint": "rgba(251, 113, 133, 0.45)"
    }
  },
  {
    "id": 6,
    "orderLabel": "06",
    "chapter": "Literatura Nacional",
    "title": "Cena 3: Sítio do Picapau Amarelo",
    "subtitle": "Homenagem a Monteiro Lobato e ao folclore brasileiro",
    "badge": "CENA 3",
    "type": "artwork",
    "image": "assets/images/06-sitio-do-picapau-amarelo.jpg",
    "accentColor": "#facc15",
    "particles": "gold",
    "stageTexts": {
      "eyebrow": "ATO III • MONTEIRO LOBATO",
      "headline": "“Um país se faz com homens e livros”",
      "leadQuote": "“Na varanda de Dona Benta, o pó de pirlimpimpim mistura ciência, folclore brasileiro e imaginação sem fim.”",
      "narration": "Criado em 1920 por Monteiro Lobato, o Sítio do Picapau Amarelo inaugurou uma literatura feita especialmente para a inteligência e a curiosidade da criança brasileira.",
      "highlights": [
        {
          "icon": "🎀",
          "text": "Emília nos ensina a perguntar, inventar palavras e defender ideias com coragem."
        },
        {
          "icon": "🌽",
          "text": "Visconde de Sabugosa mostra que estudar e experimentar pode ser fascinante."
        },
        {
          "icon": "👵",
          "text": "Dona Benta e Tia Nastácia celebram a escuta, o carinho e as raízes populares."
        }
      ],
      "closingTag": "🌽 Pó de pirlimpimpim: seguimos nossa viagem pelo Brasil!"
    },
    "video": null,
    "operatorCue": {
      "audioChannel": "Trilha Temática do Sítio + Microfones",
      "stageDirection": "Apresentação da turma com Emília, Visconde, Narizinho, Pedrinho e Dona Benta.",
      "nextHint": "Slide 07: Turma da Mônica — Abertura do Bloco"
    },
    "didactic": {
      "headline": "O Universo Encantado de Monteiro Lobato",
      "summary": "Criado por Monteiro Lobato em 1920, o Sítio do Picapau Amarelo misturou a vida no campo brasileiro, a mitologia, a ciência e o folclore, fundando a moderna literatura infantil do Brasil.",
      "authorInfo": "José Bento Renato Monteiro Lobato (1882–1948) • Dia Nacional do Livro Infantil (18 de abril).",
      "quote": "“Um país se faz com homens e livros.” — Monteiro Lobato",
      "interactiveWidget": {
        "kind": "characters",
        "title": "Clique nos Personagens do Sítio",
        "characters": [
          {
            "name": "🎀 Emília",
            "desc": "A boneca de pano tagarela, inventiva e cheia de ideias que representa a liberdade da imaginação."
          },
          {
            "name": "🌽 Visconde",
            "desc": "Feito de sabugo de milho, é o sábio cientista da turma — apaixonado por livros e descobertas."
          },
          {
            "name": "👧 Narizinho",
            "desc": "Sonhadora e corajosa, é quem costura a boneca Emília e conduz as aventuras no Reino das Águas Claras."
          },
          {
            "name": "👒 Pedrinho",
            "desc": "Aventureiro e curioso, adora explorar as matas e aprender histórias do Brasil com o avô e os amigos."
          },
          {
            "name": "👵 Dona Benta",
            "desc": "A avó sábia que transforma a varanda em sala de aula encantada ao contar histórias do mundo todo."
          },
          {
            "name": "🍲 Tia Nastácia",
            "desc": "Carinhosa e guardiã da sabedoria popular, dos bolinhos de chuva e das lendas do folclore."
          }
        ]
      }
    },
    "defaultMediaView": "art",
    "theme": {
      "bgStart": "#141d0b",
      "bgEnd": "#091119",
      "borderTint": "rgba(250, 204, 21, 0.45)"
    }
  },
  {
    "id": 7,
    "orderLabel": "07",
    "chapter": "Turma da Mônica",
    "title": "Turma da Mônica: Mauricio de Sousa",
    "subtitle": "Abertura do bloco dedicado aos quadrinhos mais amados do Brasil",
    "badge": "TURMA DA MÔNICA",
    "type": "artwork",
    "image": "assets/images/07-turma-da-monica-geral.jpg",
    "accentColor": "#ef4444",
    "particles": "stars",
    "stageTexts": {
      "eyebrow": "ATO IV • MAURICIO DE SOUSA",
      "headline": "Quantas gerações aprenderam a amar ler dentro de um gibi?",
      "leadQuote": "“No Bairro do Limoeiro, amizade, humor e desenho andam juntos para transformar qualquer criança em leitora.”",
      "narration": "Há mais de seis décadas, Mauricio de Sousa transforma traços simples em afeto universal. Antes dos quatro solos individuais, celebramos o criador e toda a sua turminha reunida.",
      "highlights": [
        {
          "icon": "💬",
          "text": "Os balões de quadrinhos aproximam imagem, ritmo e alfabetização com alegria."
        },
        {
          "icon": "🤝",
          "text": "Mesmo entre implicâncias de brincadeira, a amizade sempre vence no final."
        },
        {
          "icon": "🌟",
          "text": "Preparem os aplausos: vêm aí os solos de Mônica, Cebolinha, Magali e Cascão!"
        }
      ],
      "closingTag": "📖 Do papel de gibi direto para a luz do palco!"
    },
    "video": null,
    "operatorCue": {
      "audioChannel": "Microfone Palco / Trilha Alegria",
      "stageDirection": "Apresentação geral do bloco antes da entrada individual dos 4 solos.",
      "nextHint": "Slide 08: Solo da Mônica (Vídeo)"
    },
    "didactic": {
      "headline": "Os Gibis na Formação de Leitores",
      "summary": "Para milhões de brasileiros, os quadrinhos da Turma da Mônica foram a porta de entrada para o gosto pela leitura — unindo texto curto, humor, expressão visual e valores de amizade.",
      "authorInfo": "Mauricio de Sousa (nascido em 1935) • Mais de 60 anos encantando gerações no Bairro do Limoeiro.",
      "quote": "“Ler histórias em quadrinhos desperta o prazer pela leitura para toda a vida.”",
      "interactiveWidget": {
        "kind": "solo-launcher",
        "title": "Acesso Rápido aos 4 Solos da Turminha",
        "instruction": "Clique para saltar diretamente para qualquer solo durante os ensaios:",
        "solos": [
          {
            "label": "🐰 Solo Mônica",
            "targetIndex": 8,
            "color": "#ef4444"
          },
          {
            "label": "⚽ Solo Cebolinha",
            "targetIndex": 9,
            "color": "#22c55e"
          },
          {
            "label": "🍉 Solo Magali",
            "targetIndex": 10,
            "color": "#eab308"
          },
          {
            "label": "☂️ Solo Cascão",
            "targetIndex": 11,
            "color": "#f97316"
          }
        ]
      }
    },
    "defaultMediaView": "art",
    "theme": {
      "bgStart": "#210b12",
      "bgEnd": "#0a1022",
      "borderTint": "rgba(239, 68, 68, 0.45)"
    }
  },
  {
    "id": 8,
    "orderLabel": "08",
    "chapter": "Turma da Mônica",
    "title": "Solo da Mônica",
    "subtitle": "A dona da rua e seu inseparável coelhinho Sansão",
    "badge": "SOLO 1 • VÍDEO",
    "type": "artwork-video",
    "image": "assets/images/08-solo-monica.jpg",
    "accentColor": "#ef4444",
    "particles": "stars",
    "stageTexts": {
      "eyebrow": "ATO IV • SOLO 1 DE 4",
      "headline": "Força no gesto, liderança na turma e ternura no coração",
      "leadQuote": "“Desde 1963, a Mônica nos mostra que ser forte também é saber acolher, perdoar e defender quem amamos.”",
      "narration": "De vestido vermelho e coelhinho azul nos braços, ela abre a sequência de solos celebrando a coragem, o protagonismo infantil e o carinho sincero pelos amigos.",
      "highlights": [
        {
          "icon": "💪",
          "text": "Coragem e atitude diante dos desafios do dia a dia."
        },
        {
          "icon": "👑",
          "text": "Liderança que nasce da confiança e da presença alegre."
        },
        {
          "icon": "💙",
          "text": "O inseparável Sansão lembra que todo gigante guarda doçura."
        }
      ],
      "closingTag": "🐰 Com vocês no palco: o solo da Mônica!"
    },
    "video": {
      "id": "solo-monica",
      "youtubeId": "IVN70CbyU4M",
      "url": "https://youtu.be/IVN70CbyU4M",
      "title": "Solo da Mônica",
      "durationLabel": "Solo",
      "durationSeconds": 0,
      "cueNote": "Exibir a arte na entrada da aluna; disparar o vídeo em sincronia com a coreografia."
    },
    "operatorCue": {
      "audioChannel": "P.A. da Casa (Vídeo Solo Mônica)",
      "stageDirection": "Entrada da personagem com Sansão azul no palco.",
      "nextHint": "Slide 09: Solo do Cebolinha (Vídeo)"
    },
    "didactic": {
      "headline": "Protagonismo e Afeto no Limoeiro",
      "summary": "Criada em 1963 e inspirada na filha de Mauricio de Sousa, Mônica tornou-se símbolo de força feminina, coragem para defender os amigos e ternura com seu coelhinho azul.",
      "authorInfo": "Primeira aparição: tira de jornal em 1963.",
      "quote": "“A verdadeira força está no coração e na lealdade aos amigos.”",
      "interactiveWidget": {
        "kind": "traits",
        "title": "Valores Representados pela Personagem",
        "traits": [
          {
            "title": "💪 Coragem",
            "detail": "Não tem medo de desafios e defende quem precisa."
          },
          {
            "title": "👑 Liderança",
            "detail": "Organiza a turma e inspira confiança no grupo."
          },
          {
            "title": "💙 Afeto",
            "detail": "Carinho incondicional pelo Sansão e pelos colegas."
          },
          {
            "title": "🤝 Justiça",
            "detail": "Resolve conflitos sem guardar rancor."
          }
        ]
      }
    },
    "defaultMediaView": "art",
    "theme": {
      "bgStart": "#240a10",
      "bgEnd": "#0c1020",
      "borderTint": "rgba(239, 68, 68, 0.48)"
    }
  },
  {
    "id": 9,
    "orderLabel": "09",
    "chapter": "Turma da Mônica",
    "title": "Solo do Cebolinha",
    "subtitle": "Planos infalíveis, criatividade e bom humor",
    "badge": "SOLO 2 • VÍDEO",
    "type": "artwork-video",
    "image": "assets/images/09-solo-cebolinha.jpg",
    "accentColor": "#22c55e",
    "particles": "stars",
    "stageTexts": {
      "eyebrow": "ATO IV • SOLO 2 DE 4",
      "headline": "Um plano infalível de alegria, invenção e amizade",
      "leadQuote": "“Quando um plano dá errado, o segredo não é desistir — é rir de si mesmo e desenhar outra ideia!”",
      "narration": "Com seus cinco fios de cabelo e seu jeito único de falar, o Cebolinha representa a mente inquieta da infância: cheia de rascunhos, criatividade e vontade de brincar.",
      "highlights": [
        {
          "icon": "🧠",
          "text": "Criatividade sem limites desenhada na prancheta de ideias."
        },
        {
          "icon": "🗣️",
          "text": "Respeito e carinho pelas diferenças no modo de falar de cada criança."
        },
        {
          "icon": "🔄",
          "text": "Persistência bem-humorada para tentar de novo sempre que preciso."
        }
      ],
      "closingTag": "⚽ Atenção plateia: o plano infalível vai começar!"
    },
    "video": {
      "id": "solo-cebolinha",
      "youtubeId": "A8PPa41WUZY",
      "url": "https://youtu.be/A8PPa41WUZY",
      "title": "Solo do Cebolinha",
      "durationLabel": "Solo",
      "durationSeconds": 0,
      "cueNote": "Transição ágil logo após o encerramento do solo da Mônica."
    },
    "operatorCue": {
      "audioChannel": "P.A. da Casa (Vídeo Solo Cebolinha)",
      "stageDirection": "Entrada do personagem com prancheta/bola ou coreografia solo.",
      "nextHint": "Slide 10: Solo da Magali (Vídeo)"
    },
    "didactic": {
      "headline": "Criatividade e Respeito às Diferenças",
      "summary": "Com seus cinco fios de cabelo e a troca divertida do 'R' pelo 'L', o Cebolinha mostra o valor da persistência criativa e ensina, com leveza, a respeitar o jeito único de cada pessoa falar e ser.",
      "authorInfo": "Personagem criado em 1960; famoso pelos planos desenhados no papel.",
      "quote": "“Hoje eu tenho um plano infalível pala fazer todo mundo sollir!”",
      "interactiveWidget": {
        "kind": "traits",
        "title": "Destaques Pedagógicos do Cebolinha",
        "traits": [
          {
            "title": "🧠 Criatividade",
            "detail": "Desenha ideias e imagina soluções o tempo todo."
          },
          {
            "title": "🗣️ Diversidade",
            "detail": "Naturaliza diferenças na fala com carinho e humor."
          },
          {
            "title": "⚽ Brincadeira",
            "detail": "Valoriza o esporte e os jogos em grupo."
          },
          {
            "title": "🔄 Persistência",
            "detail": "Mesmo quando um plano falha, recomeça com alegria."
          }
        ]
      }
    },
    "defaultMediaView": "art",
    "theme": {
      "bgStart": "#0a1e14",
      "bgEnd": "#08101c",
      "borderTint": "rgba(34, 197, 94, 0.45)"
    }
  },
  {
    "id": 10,
    "orderLabel": "10",
    "chapter": "Turma da Mônica",
    "title": "Solo da Magali",
    "subtitle": "Doçura, amizade e alegria à mesa",
    "badge": "SOLO 3 • VÍDEO",
    "type": "artwork-video",
    "image": "assets/images/10-solo-magali.jpg",
    "accentColor": "#eab308",
    "particles": "petals",
    "stageTexts": {
      "eyebrow": "ATO IV • SOLO 3 DE 4",
      "headline": "A doçura de quem sabe saborear cada instante da vida",
      "leadQuote": "“A amizade verdadeira tem o sabor fresco de uma tarde de piquenique dividida com quem a gente ama.”",
      "narration": "De vestido amarelo e sorriso largo, a Magali traz leveza ao palco e nos lembra que a gentileza, a escuta e a alegria nas coisas simples tornam qualquer dia mais bonito.",
      "highlights": [
        {
          "icon": "💛",
          "text": "Gentileza que acalma conflitos e aproxima toda a turma."
        },
        {
          "icon": "🍉",
          "text": "Entusiasmo contagiante para celebrar cada pequena conquista."
        },
        {
          "icon": "🕊️",
          "text": "A companheira leal que sabe ouvir e cuidar dos amigos."
        }
      ],
      "closingTag": "🍉 Doce e radiante: agora é a vez da Magali!"
    },
    "video": {
      "id": "solo-magali",
      "youtubeId": "N0-OWV0_12E",
      "url": "https://youtu.be/N0-OWV0_12E",
      "title": "Solo da Magali",
      "durationLabel": "Solo",
      "durationSeconds": 0,
      "cueNote": "Entrada da personagem com adereço de melancia."
    },
    "operatorCue": {
      "audioChannel": "P.A. da Casa (Vídeo Solo Magali)",
      "stageDirection": "Coreografia alegre com destaque amarelo e vermelho no palco.",
      "nextHint": "Slide 11: Solo do Cascão (Vídeo)"
    },
    "didactic": {
      "headline": "Gentileza que Aproxima a Turma",
      "summary": "Mais do que amar melancias, Magali é a mediadora gentil do Bairro do Limoeiro — sempre pronta para ouvir, acolher a Mônica nos momentos difíceis e celebrar a amizade.",
      "authorInfo": "Inspirada também na filha de Mauricio de Sousa; símbolo de doçura.",
      "quote": "“A amizade verdadeira tem sempre o sabor mais doce da vida.”",
      "interactiveWidget": {
        "kind": "traits",
        "title": "Qualidades da Magali em Cena",
        "traits": [
          {
            "title": "💛 Gentileza",
            "detail": "Trata todos com carinho e acolhimento."
          },
          {
            "title": "🍉 Alegria",
            "detail": "Encontra felicidade nas coisas simples do dia."
          },
          {
            "title": "🕊️ Mediação",
            "detail": "Ajuda a manter a paz e a harmonia entre os amigos."
          },
          {
            "title": "🐱 Companheirismo",
            "detail": "Cuidado e amor pelos animais, como o gatinho Mingau."
          }
        ]
      }
    },
    "defaultMediaView": "art",
    "theme": {
      "bgStart": "#221a08",
      "bgEnd": "#110d17",
      "borderTint": "rgba(234, 179, 8, 0.45)"
    }
  },
  {
    "id": 11,
    "orderLabel": "11",
    "chapter": "Turma da Mônica",
    "title": "Solo do Cascão",
    "subtitle": "Invenção, brincadeira de rua e companheirismo",
    "badge": "SOLO 4 • VÍDEO",
    "type": "artwork-video",
    "image": "assets/images/11-solo-cascao.jpg",
    "accentColor": "#f97316",
    "particles": "gold",
    "stageTexts": {
      "eyebrow": "ATO IV • SOLO 4 DE 4",
      "headline": "Com imaginação, até uma caixa simples vira o maior brinquedo do mundo",
      "leadQuote": "“De guarda-chuva em punho e sorriso no rosto, o Cascão fecha nossos solos com energia, humor e companheirismo.”",
      "narration": "Campeão das brincadeiras inventadas e amigo para todas as horas, o Cascão lembra que a verdadeira riqueza da infância está em criar com os amigos, mesmo com materiais simples.",
      "highlights": [
        {
          "icon": "♻️",
          "text": "Sustentabilidade e inventividade transformando sucata em diversão."
        },
        {
          "icon": "😄",
          "text": "Bom humor que transforma imprevistos em risada coletiva."
        },
        {
          "icon": "☂️",
          "text": "Companheirismo fiel para fechar o bloco da Turma da Mônica!"
        }
      ],
      "closingTag": "☂️ Aplausos para o solo do Cascão e toda a turminha!"
    },
    "video": {
      "id": "solo-cascao",
      "youtubeId": "8dfdu6A5OAM",
      "url": "https://youtu.be/8dfdu6A5OAM",
      "title": "Solo do Cascão",
      "durationLabel": "Solo",
      "durationSeconds": 0,
      "cueNote": "Encerrar o bloco da Turma da Mônica com salva de palmas."
    },
    "operatorCue": {
      "audioChannel": "P.A. da Casa (Vídeo Solo Cascão)",
      "stageDirection": "Entrada com guarda-chuva; fechamento do bloco Turma da Mônica.",
      "nextHint": "Slide 12: Ziraldo e o Menino Maluquinho no Mundo de Toy Story"
    },
    "didactic": {
      "headline": "Imaginação que Transforma Materiais Simples",
      "summary": "Cascão é o mestre em transformar caixas de papelão, tampinhas e sucata em brinquedos incríveis — despertando nas crianças o valor da criatividade e do reaproveitamento.",
      "authorInfo": "Criado em 1961; um dos personagens mais populares pelo bom humor.",
      "quote": "“Com imaginação, qualquer coisa simples vira o melhor brinquedo do mundo!”",
      "interactiveWidget": {
        "kind": "traits",
        "title": "Aprendizados com o Cascão",
        "traits": [
          {
            "title": "♻️ Sustentabilidade",
            "detail": "Constrói brinquedos criativos reaproveitando materiais."
          },
          {
            "title": "😄 Bom Humor",
            "detail": "Leveza e risada contagiante em todas as situações."
          },
          {
            "title": "🤝 Lealdade",
            "detail": "Amigo fiel de todas as horas no Bairro do Limoeiro."
          },
          {
            "title": "☂️ Esperteza",
            "detail": "Sempre preparado com seu guarda-chuva!"
          }
        ]
      }
    },
    "defaultMediaView": "art",
    "theme": {
      "bgStart": "#221208",
      "bgEnd": "#0c121e",
      "borderTint": "rgba(249, 115, 22, 0.45)"
    }
  },
  {
    "id": 12,
    "orderLabel": "12",
    "chapter": "Literatura Infantil",
    "title": "Menino Maluquinho no Mundo de Toy Story",
    "subtitle": "Homenagem a Ziraldo — A infância livre, lúdica e imaginativa",
    "badge": "SLIDE + VÍDEO",
    "type": "artwork-video",
    "image": "assets/images/12-ziraldo-menino-maluquinho.jpg",
    "accentColor": "#3b82f6",
    "particles": "stars",
    "stageTexts": {
      "eyebrow": "ATO V • TRIBUTO A ZIRALDO",
      "headline": "“Ler é mais importante do que estudar” — Ziraldo",
      "leadQuote": "“Basta uma panela na cabeça e um quarto cheio de brinquedos amigos para uma criança conquistar o infinito e além!”",
      "narration": "Unimos o eterno Menino Maluquinho de Ziraldo ao universo encantado de Toy Story para celebrar o direito de brincar, inventar mundos e guardar para sempre a alegria da infância.",
      "highlights": [
        {
          "icon": "🍲",
          "text": "Uma panela de cozinha vira coroa e capacete de herói na imaginação livre."
        },
        {
          "icon": "🧸",
          "text": "Os brinquedos e os livros ganham vida quando são amados de verdade."
        },
        {
          "icon": "🎬",
          "text": "1º Slide na apresentação da turma • 2º Disparo do vídeo logo após."
        }
      ],
      "closingTag": "⭐ Viva Ziraldo! Viva a infância que nunca perde o brilho!"
    },
    "video": {
      "id": "menino-maluquinho",
      "youtubeId": "oat0l_Dau2Y",
      "url": "https://youtu.be/oat0l_Dau2Y",
      "title": "Vídeo: Menino Maluquinho no Mundo de Toy Story",
      "durationLabel": "Cena",
      "durationSeconds": 0,
      "cueNote": "ATENÇÃO: Exibir primeiro a imagem fixa do slide durante a apresentação e disparar o vídeo logo em seguida."
    },
    "operatorCue": {
      "audioChannel": "Microfones Palco -> P.A. da Casa (Vídeo)",
      "stageDirection": "1º Slide fixo na entrada; 2º Vídeo executado logo após a imagem.",
      "nextHint": "Slide 13: Vídeo Especial — A Importância da Leitura"
    },
    "didactic": {
      "headline": "Ziraldo e a Magia de Ser Criança",
      "summary": "Lançado em 1980, 'O Menino Maluquinho' celebra a criança curiosa, cheia de amigos e que transforma uma panela em chapéu de guerreiro — dialogando perfeitamente com o universo encantado dos brinquedos vivos de Toy Story.",
      "authorInfo": "Ziraldo Alves Pinto (1932–2024) — Cartunista, escritor e ícone da cultura brasileira.",
      "quote": "“Ler é mais importante do que estudar.” — Ziraldo",
      "interactiveWidget": {
        "kind": "two-step",
        "title": "Sequência Obrigatória desta Cena",
        "steps": [
          {
            "step": "1º Passo",
            "title": "Imagem Fixa no Telão",
            "desc": "Apresentação inicial da turma com Ziraldo e o Menino Maluquinho em destaque."
          },
          {
            "step": "2º Passo",
            "title": "Disparo do Vídeo",
            "desc": "Logo após a apresentação da imagem, acionar o vídeo vinculado no telão."
          }
        ]
      }
    },
    "defaultMediaView": "art",
    "theme": {
      "bgStart": "#09172b",
      "bgEnd": "#0a0d1d",
      "borderTint": "rgba(59, 130, 246, 0.45)"
    }
  },
  {
    "id": 13,
    "orderLabel": "13",
    "chapter": "Momento Especial",
    "title": "Vídeo Especial: A Importância da Leitura",
    "subtitle": "Reflexão sobre o poder transformador dos livros na escola e na família",
    "badge": "MOMENTO REFLEXIVO",
    "type": "reflection-video",
    "image": "assets/images/04-a-menina-na-biblioteca.jpg",
    "accentColor": "#a855f7",
    "particles": "gold",
    "stageTexts": {
      "eyebrow": "ATO V • REFLEXÃO PARA FAMÍLIAS E EDUCADORES",
      "headline": "Quem lê vive mil vidas antes de escrever a sua própria",
      "leadQuote": "“O livro dado na infância não ocupa apenas a estante — constrói pontes, vocabulário, empatia e futuro.”",
      "narration": "Fazemos uma breve pausa no ritmo festivo para lembrar a pais, responsáveis e professores que o exemplo em casa e o incentivo na escola são as chaves de todo grande leitor.",
      "highlights": [
        {
          "icon": "📚",
          "text": "Ler em voz alta com as crianças cria memórias afetivas que duram a vida toda."
        },
        {
          "icon": "💡",
          "text": "A leitura amplia o pensamento crítico, a escrita e a criatividade."
        },
        {
          "icon": "❤️",
          "text": "Cada página lida hoje é uma oportunidade aberta amanhã."
        }
      ],
      "closingTag": "💜 Assista ao vídeo especial sobre a importância da literatura!"
    },
    "video": {
      "id": "importancia-leitura",
      "youtubeId": "2hSXlu0OtXI",
      "url": "https://youtu.be/2hSXlu0OtXI",
      "title": "Vídeo: A Importância da Leitura",
      "durationLabel": "Especial",
      "durationSeconds": 0,
      "cueNote": "Baixar a luz do palco para concentrar toda a atenção da plateia no telão."
    },
    "operatorCue": {
      "audioChannel": "P.A. da Casa (Vídeo Especial)",
      "stageDirection": "Reduzir iluminação de palco; foco 100% no telão.",
      "nextHint": "Slide 14: Cecília Meireles — Leilão de Jardim"
    },
    "didactic": {
      "headline": "Por que Incentivar a Leitura Desde Cedo?",
      "summary": "Momento de pausa emocionante no meio do espetáculo para lembrar às famílias e educadores que o hábito de ler constrói cidadãos críticos, criativos e sensíveis.",
      "authorInfo": "Ponte entre o bloco lúdico infantil e o bloco poético da literatura brasileira.",
      "quote": "“A leitura é para o intelecto o que o exercício é para o corpo.” — Joseph Addison",
      "interactiveWidget": {
        "kind": "pillars",
        "title": "4 Pilares da Formação Leitora",
        "pillars": [
          {
            "icon": "📚",
            "title": "Vocabulário",
            "text": "Amplia o domínio da língua e a capacidade de argumentar."
          },
          {
            "icon": "💡",
            "title": "Criatividade",
            "text": "Estimula conexões novas e soluções originais."
          },
          {
            "icon": "❤️",
            "title": "Sensibilidade",
            "text": "Desenvolve inteligência emocional e escuta."
          },
          {
            "icon": "🧭",
            "title": "Autonomia",
            "text": "Forma leitores capazes de interpretar o mundo."
          }
        ]
      }
    },
    "defaultMediaView": "video",
    "theme": {
      "bgStart": "#190c29",
      "bgEnd": "#090b1a",
      "borderTint": "rgba(168, 85, 247, 0.45)"
    }
  },
  {
    "id": 14,
    "orderLabel": "14",
    "chapter": "Poesia Brasileira",
    "title": "Cecília Meireles: Leilão de Jardim",
    "subtitle": "Sensibilidade, ritmo e encantamento na poesia infantil",
    "badge": "POESIA • CENA",
    "type": "artwork",
    "image": "assets/images/13-cecilia-meireles-leilao-de-jardim.jpg",
    "accentColor": "#ec4899",
    "particles": "petals",
    "stageTexts": {
      "eyebrow": "ATO VI • POESIA DE CECÍLIA MEIRELES",
      "headline": "“Quem me compra um jardim com flores? Borboletas de muitas cores...”",
      "leadQuote": "“Num leilão onde não existe dinheiro, o que vale de verdade são o raio de sol, o ninho, o caracol e a beleza gratuita da vida.”",
      "narration": "Cecília Meireles, fundadora da primeira biblioteca infantil do Brasil, compôs versos musicais que ensinam as crianças a perceber a poesia nas menores criaturas do quintal.",
      "highlights": [
        {
          "icon": "🌺",
          "text": "Flores e cores revelam a riqueza simples que nasce ao ar livre."
        },
        {
          "icon": "🦋",
          "text": "Borboletas e passarinhos dão leveza e musicalidade a cada estrofe."
        },
        {
          "icon": "🐜",
          "text": "Até um formigueiro e um caracol viram tesouros no olhar da poetisa."
        }
      ],
      "closingTag": "🌸 Ouçam com o coração os versos de Leilão de Jardim!"
    },
    "video": null,
    "operatorCue": {
      "audioChannel": "Microfones Palco + Fundo Suave",
      "stageDirection": "Recitação e encenação do poema 'Leilão de Jardim' pelos alunos.",
      "nextHint": "Slide 15: Cecília Meireles & Drummond — Menina"
    },
    "didactic": {
      "headline": "A Musicalidade dos Versos de Cecília",
      "summary": "Em 'Leilão de Jardim' (da obra 'Ou Isto ou Aquilo'), Cecília Meireles convida a plateia a olhar com ternura para a natureza — onde flores, passarinhos, borboletas e formigas têm valor inestimável.",
      "authorInfo": "Cecília Meireles (1901–1964) • Fundou em 1934 a primeira biblioteca infantil do Brasil, no Rio de Janeiro.",
      "quote": "“Quem me compra um jardim com flores? Borboletas de muitas cores...”",
      "interactiveWidget": {
        "kind": "poem-explorer",
        "title": "Elementos Poéticos do Jardim (Clique para descobrir)",
        "elements": [
          {
            "item": "🌺 Flores & Cores",
            "meaning": "Simbolizam a beleza gratuita da infância que não pode ser comprada com dinheiro."
          },
          {
            "item": "🦋 Borboletas",
            "meaning": "Representam a leveza, a transformação e a liberdade poética dos versos."
          },
          {
            "item": "🐦 Passarinhos",
            "meaning": "Trazem a musicalidade natural e o ritmo característico da poesia de Cecília."
          },
          {
            "item": "🐜 Formigueiro & Caracol",
            "meaning": "Mostram o olhar atento e carinhoso para os pequenos detalhes da natureza."
          }
        ]
      }
    },
    "defaultMediaView": "art",
    "theme": {
      "bgStart": "#230f1c",
      "bgEnd": "#0c1317",
      "borderTint": "rgba(236, 72, 153, 0.45)"
    }
  },
  {
    "id": 15,
    "orderLabel": "15",
    "chapter": "Poesia Brasileira",
    "title": "Cecília Meireles & Carlos Drummond: Menina",
    "subtitle": "Encontro poético de dois gigantes da literatura nacional",
    "badge": "LITERATURA",
    "type": "artwork",
    "image": "assets/images/14-drummond-e-cecilia-menina.jpg",
    "accentColor": "#d97706",
    "particles": "gold",
    "stageTexts": {
      "eyebrow": "ATO VI • ENCONTRO DE MESTRES",
      "headline": "Quando Drummond e Cecília dialogam, a infância ganha eternidade",
      "leadQuote": "“As coisas têm peso, massa, volume e tamanho — mas os sonhos e a poesia de uma criança não conhecem limites.”",
      "narration": "Dois dos maiores nomes do modernismo brasileiro dividem o palco nesta cena literária: a delicadeza lírica de Cecília Meireles encontra a profundidade humana de Carlos Drummond de Andrade.",
      "highlights": [
        {
          "icon": "✍️",
          "text": "Carlos Drummond transforma a memória cotidiana em emoção universal."
        },
        {
          "icon": "🌸",
          "text": "Cecília Meireles traduz o encanto da menina que observa o mundo com ternura."
        },
        {
          "icon": "📜",
          "text": "A palavra poética atravessa gerações mantendo viva a voz da nossa cultura."
        }
      ],
      "closingTag": "📜 Poesia brasileira viva na voz dos nossos estudantes!"
    },
    "video": null,
    "operatorCue": {
      "audioChannel": "Microfones Palco",
      "stageDirection": "Interpretação literária e declamação com foco nos autores.",
      "nextHint": "Slide 16: Jorge Amado — A Bahia em Palavras (Vídeo)"
    },
    "didactic": {
      "headline": "Diálogo Entre Dois Mestres da Poesia",
      "summary": "Neste quadro, as vozes líricas de Cecília Meireles e Carlos Drummond de Andrade se encontram para celebrar a infância, o olhar curioso da menina e a força da palavra poética.",
      "authorInfo": "Modernismo Brasileiro (Século XX) — Poesia que conversa com todas as idades.",
      "quote": "“As coisas têm peso, massa, volume, tamanho... Mas o sonho não tem limite.”",
      "interactiveWidget": {
        "kind": "tabs",
        "title": "Conheça os Dois Poetas em Cena",
        "tabs": [
          {
            "label": "✍️ Carlos Drummond de Andrade",
            "heading": "O Poeta do Cotidiano (1902–1987)",
            "body": "Nascido em Itabira (MG), transformava cenas simples do dia a dia, memórias de infância e reflexões humanas em versos profundos, irônicos e emocionantes."
          },
          {
            "label": "🌸 Cecília Meireles",
            "heading": "A Voz Lírica da Infância (1901–1964)",
            "body": "Poetisa, professora e jornalista, dedicou obras inesquecíveis às crianças, unindo musicalidade, imagens delicadas e respeito à inteligência infantil."
          }
        ]
      }
    },
    "defaultMediaView": "art",
    "theme": {
      "bgStart": "#20170c",
      "bgEnd": "#0d0f1a",
      "borderTint": "rgba(217, 119, 6, 0.45)"
    }
  },
  {
    "id": 16,
    "orderLabel": "16",
    "chapter": "Regionalismo & Música",
    "title": "Jorge Amado: A Bahia em Palavras e Cores",
    "subtitle": "Literatura regional, cultura popular e identidade brasileira",
    "badge": "JORGE AMADO • VÍDEO",
    "type": "artwork-video",
    "image": "assets/images/15-jorge-amado.jpg",
    "accentColor": "#f59e0b",
    "particles": "gold",
    "stageTexts": {
      "eyebrow": "ATO VII • JORGE AMADO E A BAHIA",
      "headline": "A Bahia em palavras, cores, aromas de cacau e personagens do povo",
      "leadQuote": "“A literatura é a forma mais bela de guardar na memória a alma, o ritmo e o sorriso de todo um povo.”",
      "narration": "Das lavouras de cacau no sul baiano às ladeiras coloridas do Pelourinho, Jorge Amado levou a cultura popular brasileira para o mundo inteiro — sem esquecer a ternura das histórias infantis.",
      "highlights": [
        {
          "icon": "🍫",
          "text": "O cheiro do cacau e as raízes históricas de Ilhéus e Itabuna."
        },
        {
          "icon": "🏛️",
          "text": "As cores do Pelourinho, os tambores e a alegria do povo baiano."
        },
        {
          "icon": "🐱",
          "text": "O afeto além das diferenças em 'O Gato Malhado e a Andorinha Sinhá'."
        }
      ],
      "closingTag": "🥁 Com toda a vibração da Bahia: Jorge Amado em cena!"
    },
    "video": {
      "id": "jorge-amado",
      "youtubeId": "fnBGyTNltHg",
      "url": "https://youtu.be/fnBGyTNltHg",
      "title": "Vídeo: Bloco Jorge Amado",
      "durationLabel": "Bloco",
      "durationSeconds": 0,
      "cueNote": "Projetar o slide regional e disparar o vídeo temático de Jorge Amado."
    },
    "operatorCue": {
      "audioChannel": "P.A. da Casa (Vídeo Jorge Amado)",
      "stageDirection": "Figurinos coloridos baianos; transição para o vídeo do autor.",
      "nextHint": "Slide 17: Chico Buarque — A Banda (Vídeo + Musical)"
    },
    "didactic": {
      "headline": "O Brasil Retratado com Sabor e Alegria",
      "summary": "Jorge Amado levou o cheiro do cacau, as ladeiras do Pelourinho, a música dos tambores e a força do povo baiano para as páginas de livros lidos no mundo inteiro.",
      "authorInfo": "Jorge Amado (1912–2001) • Autor de clássicos e também de histórias infantis como 'O Gato Malhado e a Andorinha Sinhá'.",
      "quote": "“A literatura é a maneira mais bela de conhecer a alma de um povo.”",
      "interactiveWidget": {
        "kind": "tabs",
        "title": "O Universo de Jorge Amado",
        "tabs": [
          {
            "label": "🍫 Terras do Cacau",
            "heading": "Raízes no Sul da Bahia",
            "body": "Nascido em Itabuna e criado em Ilhéus, retratou as fazendas de cacau e a força dos trabalhadores brasileiros."
          },
          {
            "label": "🏛️ Pelourinho & Cultura",
            "heading": "Cores, Música e Fé",
            "body": "Salvador aparece viva em suas histórias, celebrando a miscigenação, os ritmos e as tradições populares."
          },
          {
            "label": "🐱 Gato Malhado",
            "heading": "Obra Para Crianças",
            "body": "Escrita em 1948 para seu filho João Jorge, a fábula 'O Gato Malhado e a Andorinha Sinhá' ensina sobre amor além das diferenças."
          }
        ]
      }
    },
    "defaultMediaView": "art",
    "theme": {
      "bgStart": "#24130a",
      "bgEnd": "#0d1220",
      "borderTint": "rgba(245, 158, 11, 0.45)"
    }
  },
  {
    "id": 17,
    "orderLabel": "17",
    "chapter": "Regionalismo & Música",
    "title": "Chico Buarque: A Banda",
    "subtitle": "Vídeo introdutório e grande apresentação musical coletiva",
    "badge": "MUSICAL • VÍDEO",
    "type": "artwork-video",
    "image": "assets/images/16-chico-buarque-a-banda.jpg",
    "accentColor": "#ef4444",
    "particles": "notes",
    "stageTexts": {
      "eyebrow": "ATO VII • POESIA CANTADA DE CHICO BUARQUE",
      "headline": "“Pra ver a banda passar cantando coisas de amor...”",
      "leadQuote": "“Quando a música e a poesia se encontram na mesma rua, até a tristeza sorri e toda a cidade sai à janela.”",
      "narration": "Desde 1966, 'A Banda' mostra como a arte desperta alegria coletiva. Após o vídeo introdutório sobre Chico Buarque, nossos estudantes celebram esse clássico inesquecível da MPB.",
      "highlights": [
        {
          "icon": "🎬",
          "text": "1º Momento: Vídeo introdutório apresentando a obra de Chico Buarque."
        },
        {
          "icon": "🎺",
          "text": "2º Momento: Entrada festiva da banda musical com toda a escola cantando."
        },
        {
          "icon": "🎶",
          "text": "Música e literatura caminhando juntas como linguagem do coração."
        }
      ],
      "closingTag": "🎺 Abrindo alas: é hora de ver A Banda passar!"
    },
    "video": {
      "id": "chico-buarque",
      "youtubeId": "97sufG7zeDk",
      "url": "https://youtu.be/97sufG7zeDk",
      "title": "Vídeo de Introdução: Chico Buarque",
      "durationLabel": "Intro + Música",
      "durationSeconds": 0,
      "cueNote": "1º Rodar vídeo de introdução de Chico Buarque; 2º Manter a arte 'A Banda' iluminando a apresentação musical."
    },
    "operatorCue": {
      "audioChannel": "P.A. da Casa (Vídeo Intro -> Base Musical A Banda)",
      "stageDirection": "Entrada da banda marcial/musical infantil com instrumentos e alegria.",
      "nextHint": "Slide 18: Grande Final — Encerramento do Espetáculo"
    },
    "didactic": {
      "headline": "Quando a Música Passa e Transforma Tudo",
      "summary": "Lançada em 1966, 'A Banda' mostra como a música tem o poder de interromper a tristeza e unir toda a cidade em festa — exatamente como a arte transforma o ambiente escolar.",
      "authorInfo": "Chico Buarque de Hollanda (nascido em 1944) • Compositor, escritor e dramaturgo.",
      "quote": "“Estava à toa na vida, o meu amor me chamou pra ver a banda passar cantando coisas de amor...”",
      "interactiveWidget": {
        "kind": "two-step",
        "title": "Roteiro do Bloco Musical Final",
        "steps": [
          {
            "step": "1º Momento",
            "title": "Vídeo Introdutório Chico Buarque",
            "desc": "Apresenta o compositor e contextualiza a importância da MPB e da poesia cantada."
          },
          {
            "step": "2º Momento",
            "title": "Apresentação Musical: A Banda",
            "desc": "Slide festivo no telão acompanhando toda a banda e os alunos em cena!"
          }
        ]
      }
    },
    "defaultMediaView": "art",
    "theme": {
      "bgStart": "#210b16",
      "bgEnd": "#0a1024",
      "borderTint": "rgba(239, 68, 68, 0.45)"
    }
  },
  {
    "id": 18,
    "orderLabel": "18",
    "chapter": "Encerramento",
    "title": "Grande Final: Quando os Livros Ganham Vida",
    "subtitle": "Encerramento oficial, agradecimentos e reverência de todo o elenco",
    "badge": "GRANDE FINAL",
    "type": "finale",
    "image": "assets/images/01-capa-oficial.jpg",
    "accentColor": "#f5c542",
    "particles": "stars",
    "stageTexts": {
      "eyebrow": "GRANDE FINAL • APLAUSOS E GRATIDÃO",
      "headline": "Cada turma foi uma história — hoje todas formaram um único livro vivo!",
      "leadQuote": "“As cortinas vão se fechar no palco, mas cada livro aberto em casa manterá esta magia acesa todos os dias.”",
      "narration": "Nosso mais profundo agradecimento aos estudantes que brilharam em cena, aos professores e equipe escolar que prepararam cada detalhe, e às famílias que aplaudem e incentivam a leitura.",
      "highlights": [
        {
          "icon": "🌟",
          "text": "Parabéns a todos os alunos — verdadeiros protagonistas desta história!"
        },
        {
          "icon": "👩‍🏫",
          "text": "Gratidão à direção, coordenação, professores e equipe de apoio técnico."
        },
        {
          "icon": "📚",
          "text": "Continuemos cultivando o prazer de ler dentro e fora da sala de aula."
        }
      ],
      "closingTag": "👏 Muito obrigado! Viva os livros, viva a arte, viva a escola!"
    },
    "video": null,
    "operatorCue": {
      "audioChannel": "Trilha Festiva de Encerramento",
      "stageDirection": "Luz geral acesa; entrada de todas as turmas e professores para agradecimentos.",
      "nextHint": "Fim da apresentação (opção de fechar cortinas com tecla C)."
    },
    "didactic": {
      "headline": "Obrigado por Viver Essa História Conosco!",
      "summary": "Cada turma deu voz, cor e movimento aos livros. Que a semente da leitura plantada neste espetáculo continue florescendo na sala de aula e dentro de cada lar.",
      "authorInfo": "Realização: Equipe Pedagógica, Direção, Professores, Alunos e Famílias.",
      "quote": "“Cada turma é uma história — e hoje todas se uniram em um único livro vivo.”",
      "interactiveWidget": {
        "kind": "finale-actions",
        "title": "Controles Especiais de Encerramento",
        "message": "Use os botões abaixo no momento dos aplausos finais:"
      }
    },
    "defaultMediaView": "art",
    "theme": {
      "bgStart": "#1d0914",
      "bgEnd": "#080d22",
      "borderTint": "rgba(245, 197, 66, 0.5)"
    }
  }
];
