/* Banco local de perguntas do Quiz Arena. Edite ou amplie este arquivo livremente. */
(function () {
  const subjects = [
    {
      name: 'Matematica', icon: '➗', color: 'coral', questions: {
        facil: [
          ['Quanto e 7 x 8?', ['54', '56', '64', '48'], 1, 'Sete grupos de oito somam 56.'],
          ['Quanto e 25% de 80?', ['10', '15', '20', '25'], 2, '25% equivale a um quarto. Um quarto de 80 e 20.'],
          ['Um quadrado tem lado de 5 cm. Qual e seu perimetro?', ['10 cm', '15 cm', '20 cm', '25 cm'], 2, 'O perimetro e a soma dos quatro lados: 4 x 5 = 20 cm.']
        ],
        intermediario: [
          ['Se 3x + 5 = 20, qual e o valor de x?', ['3', '5', '7', '8'], 1, 'Subtraia 5 dos dois lados: 3x = 15. Dividindo por 3, x = 5.'],
          ['Qual e o resultado de 2 elevado a 5?', ['16', '25', '32', '64'], 2, '2 x 2 x 2 x 2 x 2 = 32.'],
          ['Qual e a media de 6, 8, 10 e 12?', ['8', '9', '10', '11'], 1, 'Some os valores (36) e divida pela quantidade (4): media 9.']
        ],
        avancado: [
          ['Quanto representa 15% de 240?', ['24', '30', '36', '42'], 2, '10% de 240 e 24; 5% e 12. Juntos, 15% sao 36.'],
          ['Quais sao as raizes de x² - 5x + 6 = 0?', ['1 e 6', '2 e 3', '-2 e -3', '3 e 5'], 1, 'A expressao fatorada e (x - 2)(x - 3), portanto as raizes sao 2 e 3.'],
          ['Ao lancar um dado comum, qual a probabilidade de sair um numero par?', ['1/6', '1/3', '1/2', '2/3'], 2, 'Ha tres resultados pares entre seis possiveis: 3/6 = 1/2.']
        ]
      }
    },
    {
      name: 'Portugues', icon: '📚', color: 'purple', questions: {
        facil: [
          ['Qual e o plural correto de pao?', ['Paos', 'Poes', 'Paes', 'Paoes'], 2, 'O plural de pao e paes.'],
          ['Na palavra cafe, a silaba tonica e a ultima. Ela e:', ['Oxítona', 'Paroxítona', 'Proparoxítona', 'Monossílaba'], 0, 'Cafe tem a ultima silaba como tonica: e uma palavra oxitona.'],
          ['Qual classe de palavra caracteriza ou qualifica um substantivo?', ['Verbo', 'Adjetivo', 'Pronome', 'Artigo'], 1, 'O adjetivo atribui caracteristicas ao substantivo.']
        ],
        intermediario: [
          ['Qual frase apresenta concordancia correta?', ['Fazem dois anos que viajei.', 'Faz dois anos que viajei.', 'Fazem dois ano que viajei.', 'Faz dois anos que viajamos ontem.'], 1, 'Quando indica tempo decorrido, o verbo fazer e impessoal e fica no singular.'],
          ['Em qual alternativa o uso da crase esta correto?', ['Vou a escola.', 'Vou à escola.', 'Vou há escola.', 'Vou á escola.'], 1, 'O verbo ir pede a preposicao a e escola admite artigo feminino: a + a = à.'],
          ['Na frase Os alunos chegaram cedo, qual e o sujeito?', ['Chegaram', 'Cedo', 'Os alunos', 'Alunos chegaram'], 2, 'Os alunos e quem pratica a acao expressa pelo verbo.']
        ],
        avancado: [
          ['Em A cidade acordou agitada, qual figura de linguagem aparece?', ['Metafora', 'Personificacao', 'Eufemismo', 'Hipérbole'], 1, 'Atribui-se a cidade uma acao humana: acordar. Isso e personificacao.'],
          ['Em Embora estivesse cansado, continuou, a oracao destacada expressa ideia de:', ['Causa', 'Finalidade', 'Concessao', 'Consequencia'], 2, 'Embora introduz uma concessao: um fato que nao impede o outro.'],
          ['Qual frase esta de acordo com a norma-padrao?', ['Haviam muitas pessoas na sala.', 'Havia muitas pessoas na sala.', 'Houveram muita gente na sala.', 'Haviam muita gente na sala.'], 1, 'No sentido de existir, haver e impessoal e permanece no singular.']
        ]
      }
    },
    {
      name: 'Geografia', icon: '🌍', color: 'blue', questions: {
        facil: [
          ['Qual e o maior continente em extensao territorial?', ['Africa', 'Europa', 'Asia', 'Oceania'], 2, 'A Asia e o maior continente do planeta.'],
          ['Qual e a capital do Brasil?', ['Rio de Janeiro', 'Brasilia', 'Sao Paulo', 'Salvador'], 1, 'Brasilia e a capital federal desde 1960.'],
          ['Em qual oceano desagua o rio Amazonas?', ['Pacifico', 'Indico', 'Atlantico', 'Artico'], 2, 'O rio Amazonas chega ao oceano Atlantico, no norte da America do Sul.']
        ],
        intermediario: [
          ['Qual linha imaginaria atravessa o norte do Brasil?', ['Trópico de Cancer', 'Linha do Equador', 'Meridiano de Greenwich', 'Circulo Polar Antartico'], 1, 'A Linha do Equador atravessa a regiao norte do territorio brasileiro.'],
          ['A cordilheira dos Andes esta localizada em qual continente?', ['Europa', 'Asia', 'Africa', 'America do Sul'], 3, 'Os Andes percorrem a borda oeste da America do Sul.'],
          ['O deserto do Saara fica principalmente em qual continente?', ['Africa', 'Asia', 'America', 'Oceania'], 0, 'O Saara ocupa grande parte do norte da Africa.']
        ],
        avancado: [
          ['Qual projecao cartografica amplia visualmente as areas de altas latitudes?', ['Mercator', 'Azimutal polar', 'Robinson', 'Cônica equivalente'], 0, 'A projecao de Mercator preserva angulos, mas amplia areas perto dos polos.'],
          ['O fenomeno El Nino esta associado principalmente a:', ['Resfriamento do Atlantico Norte', 'Aquecimento anormal do Pacifico equatorial', 'Aumento da camada de ozonio', 'Erupcoes no Mediterraneo'], 1, 'El Nino envolve o aquecimento anormal das aguas superficiais do Pacifico equatorial central e oriental.'],
          ['Qual conjunto de paises e atravessado pela Linha do Equador na America do Sul?', ['Brasil, Peru e Chile', 'Equador, Colombia e Brasil', 'Argentina, Uruguai e Brasil', 'Bolivia, Paraguai e Chile'], 1, 'Na America do Sul, a linha equatorial atravessa Equador, Colombia e Brasil.']
        ]
      }
    },
    {
      name: 'Historia', icon: '🏛️', color: 'gold', questions: {
        facil: [
          ['Em que ano foi proclamada a Independencia do Brasil?', ['1500', '1789', '1822', '1889'], 2, 'A Independencia foi proclamada em 7 de setembro de 1822.'],
          ['Qual civilizacao antiga se desenvolveu as margens do rio Nilo?', ['Egipcia', 'Grega', 'Fenícia', 'Persa'], 0, 'O rio Nilo foi essencial para a agricultura e a organizacao do Egito Antigo.'],
          ['Quem foi o primeiro imperador romano?', ['Julio Cesar', 'Augusto', 'Nero', 'Constantino'], 1, 'Otaviano Augusto tornou-se o primeiro imperador romano em 27 a.C.']
        ],
        intermediario: [
          ['Em que ano comecou a Revolucao Francesa?', ['1776', '1789', '1815', '1848'], 1, 'A Revolucao Francesa teve como marco inicial o ano de 1789.'],
          ['Qual tratado dividiu terras ultramarinas entre Portugal e Espanha em 1494?', ['Tratado de Versalhes', 'Tratado de Utrecht', 'Tratado de Tordesilhas', 'Tratado de Paris'], 2, 'O Tratado de Tordesilhas estabeleceu uma linha de demarcacao entre as coroas ibericas.'],
          ['Em que ano foi assinada a Lei Aurea no Brasil?', ['1822', '1850', '1871', '1888'], 3, 'A Lei Aurea, que aboliu juridicamente a escravidao no Brasil, foi assinada em 13 de maio de 1888.']
        ],
        avancado: [
          ['Qual foi o principal objetivo do Congresso de Viena, iniciado em 1814?', ['Criar a Liga das Nacoes', 'Reorganizar a Europa apos Napoleao', 'Unificar a Alemanha', 'Iniciar a Guerra Fria'], 1, 'As potencias buscaram restaurar dinastias e reorganizar o equilibrio europeu apos as guerras napoleonicas.'],
          ['A Restauracao Meiji no Japao teve inicio em:', ['1603', '1750', '1868', '1912'], 2, 'Em 1868, a Restauracao Meiji iniciou profundas transformacoes politicas, economicas e sociais no Japao.'],
          ['A Conferencia de Berlim (1884-1885) ficou historicamente ligada a:', ['Partilha colonial da Africa', 'Independencia da India', 'Unificacao italiana', 'Fim da Primeira Guerra'], 0, 'As potencias europeias estabeleceram regras para a ocupacao colonial de territorios africanos.']
        ]
      }
    },
    {
      name: 'Curiosidades', icon: '🤯', color: 'pink', questions: {
        facil: [
          ['Quantos coracoes tem um polvo?', ['Um', 'Dois', 'Tres', 'Quatro'], 2, 'O polvo possui tres coracoes: dois bombeiam sangue para as branquias e um para o corpo.'],
          ['Qual destes alimentos pode durar muitos anos quando armazenado corretamente?', ['Alface', 'Mel', 'Morango', 'Pao fresco'], 1, 'O mel tem baixa atividade de agua e alta acidez, o que dificulta o crescimento de microrganismos.'],
          ['Qual fruta e considerada uma baga do ponto de vista botanico?', ['Banana', 'Morango', 'Framboesa', 'Amora-preta'], 0, 'Botanicamente, a banana e uma baga; o morango nao e uma baga verdadeira.']
        ],
        intermediario: [
          ['Qual planeta gira em sentido retrogrado em relacao a maioria dos planetas?', ['Marte', 'Venus', 'Jupiter', 'Mercurio'], 1, 'Venus gira em sentido retrogrado, com rotacao muito lenta.'],
          ['Qual animal produz fezes em formato aproximadamente cubico?', ['Coala', 'Wombat', 'Capivara', 'Castor'], 1, 'O wombat produz fezes cubicas, uma caracteristica incomum entre mamiferos.'],
          ['Qual e o maior orgao do corpo humano?', ['Figado', 'Pulmao', 'Pele', 'Intestino delgado'], 2, 'A pele e o maior orgao do corpo humano, tanto em area quanto em massa.']
        ],
        avancado: [
          ['Os tardigrados sao conhecidos por:', ['Viverem apenas em agua fervente', 'Suportarem condicoes extremas em estado de criptobiose', 'Serem imunes a qualquer dano', 'Serem os menores virus conhecidos'], 1, 'Em criptobiose, algumas especies suportam condicoes extremas, mas nao sao indestrutiveis.'],
          ['A temperatura de um raio pode superar aproximadamente:', ['A temperatura da superficie do Sol', 'A temperatura do nucleo da Terra', 'A temperatura de uma estrela azul', 'A temperatura de fusao do tungstenio'], 0, 'O canal de um raio pode atingir cerca de 30 mil graus Celsius, varias vezes a temperatura da superficie solar.'],
          ['Por que o gelo flutua na agua liquida?', ['Porque contem ar em todas as moleculas', 'Porque e menos denso devido a sua estrutura cristalina', 'Porque sua massa desaparece', 'Porque a agua liquida e sempre mais fria'], 1, 'As ligacoes de hidrogenio formam uma estrutura mais aberta no gelo, reduzindo sua densidade.']
        ]
      }
    },
    {
      name: 'Artes', icon: '🎨', color: 'pink', questions: {
        facil: [
          ['Quem pintou a Mona Lisa?', ['Vincent van Gogh', 'Leonardo da Vinci', 'Pablo Picasso', 'Claude Monet'], 1, 'A Mona Lisa e uma obra de Leonardo da Vinci, produzida no Renascimento.'],
          ['Qual destas e uma forma de arte tridimensional?', ['Poesia', 'Pintura', 'Escultura', 'Fotografia'], 2, 'A escultura ocupa volume e pode ser observada em tres dimensoes.'],
          ['Na mistura tradicional de pigmentos, quais sao as tres cores primarias?', ['Vermelho, amarelo e azul', 'Verde, laranja e roxo', 'Preto, branco e cinza', 'Ciano, magenta e amarelo'], 0, 'No modelo tradicional de pigmentos ensinado nas artes, as cores primarias sao vermelho, amarelo e azul.']
        ],
        intermediario: [
          ['Qual artista e um dos nomes mais associados ao Impressionismo?', ['Claude Monet', 'Salvador Dali', 'Michelangelo', 'Andy Warhol'], 0, 'Claude Monet e uma das figuras centrais do Impressionismo.'],
          ['Quem pintou o teto da Capela Sistina?', ['Rafael', 'Donatello', 'Michelangelo', 'Caravaggio'], 2, 'Michelangelo realizou os afrescos do teto da Capela Sistina no Vaticano.'],
          ['Qual tecnica cria a ilusao de profundidade por meio de linhas convergentes?', ['Colagem', 'Perspectiva linear', 'Gravura em metal', 'Pontilhismo'], 1, 'A perspectiva linear organiza linhas e pontos de fuga para representar profundidade.']
        ],
        avancado: [
          ['Quem criou a pintura Guernica?', ['Joan Miro', 'Pablo Picasso', 'Francis Bacon', 'Edvard Munch'], 1, 'Picasso pintou Guernica em 1937 como resposta ao bombardeio da cidade basca.'],
          ['O termo chiaroscuro, na historia da arte, refere-se ao uso de:', ['Colagens geometricas', 'Contraste entre luz e sombra', 'Cores metalicas', 'Linhas paralelas'], 1, 'Chiaroscuro e a tecnica de modelar formas por contrastes de claro e escuro.'],
          ['Quem esculpiu a obra O Pensador?', ['Auguste Rodin', 'Henry Moore', 'Gian Lorenzo Bernini', 'Constantin Brancusi'], 0, 'O Pensador e uma das esculturas mais conhecidas de Auguste Rodin.']
        ]
      }
    },
    {
      name: 'Musica', icon: '🎵', color: 'purple', questions: {
        facil: [
          ['Quantas cordas tem um violao tradicional?', ['4', '5', '6', '7'], 2, 'O violao tradicional de seis cordas e o formato mais comum.'],
          ['Qual instrumento costuma ter teclas pretas e brancas?', ['Piano', 'Flauta', 'Violino', 'Tambor'], 0, 'O piano possui um teclado com teclas brancas e pretas.'],
          ['Qual genero musical tem forte origem no Brasil?', ['Reggae', 'Samba', 'Flamenco', 'Country'], 1, 'O samba e um genero musical brasileiro com forte presenca na cultura nacional.']
        ],
        intermediario: [
          ['Quem compôs a Nona Sinfonia, conhecida pelo tema Ode a Alegria?', ['Mozart', 'Beethoven', 'Bach', 'Chopin'], 1, 'Ludwig van Beethoven compôs a Sinfonia n.º 9.'],
          ['O reggae esta historicamente associado a qual pais?', ['Cuba', 'Jamaica', 'Nigeria', 'Espanha'], 1, 'O reggae se desenvolveu na Jamaica, especialmente a partir da decada de 1960.'],
          ['Em musica, o andamento indica principalmente:', ['A altura das notas', 'A velocidade da pulsacao', 'O numero de instrumentos', 'A tonalidade'], 1, 'O andamento indica quao rapido ou lento a musica deve ser executada.']
        ],
        avancado: [
          ['Uma fuga e uma forma musical caracterizada principalmente por:', ['Um unico tema repetido sem variacao', 'Imitacao contrapontistica entre vozes', 'Improvisacao sem estrutura', 'Uso exclusivo de percussao'], 1, 'Na fuga, um tema e apresentado e desenvolvido por entradas imitativas em diferentes vozes.'],
          ['Quem desenvolveu e sistematizou a tecnica dodecafonica?', ['Arnold Schoenberg', 'Claude Debussy', 'Antonio Vivaldi', 'Franz Schubert'], 0, 'Schoenberg desenvolveu o metodo de composicao com doze sons, influente na musica do seculo XX.'],
          ['Quem compôs o balé A Sagração da Primavera?', ['Igor Stravinsky', 'Sergei Rachmaninoff', 'Gustav Mahler', 'Maurice Ravel'], 0, 'Igor Stravinsky compôs A Sagração da Primavera, estreada em 1913.']
        ]
      }
    },
    {
      name: 'Cultura Pop', icon: '🎬', color: 'blue', questions: {
        facil: [
          ['Mario, personagem dos videogames, pertence a qual empresa?', ['Sega', 'Nintendo', 'Sony', 'Atari'], 1, 'Mario e um dos personagens mais conhecidos da Nintendo.'],
          ['Quem escreveu a serie de livros Harry Potter?', ['J. R. R. Tolkien', 'J. K. Rowling', 'C. S. Lewis', 'Suzanne Collins'], 1, 'A autora britanica J. K. Rowling criou a serie Harry Potter.'],
          ['Qual super-heroi e conhecido por usar um escudo com uma estrela?', ['Homem de Ferro', 'Thor', 'Capitao America', 'Hulk'], 2, 'O escudo com estrela e um dos simbolos do Capitao America.']
        ],
        intermediario: [
          ['Quem criou a franquia Star Wars?', ['Steven Spielberg', 'George Lucas', 'James Cameron', 'Ridley Scott'], 1, 'George Lucas criou Star Wars, cuja primeira producao cinematografica estreou em 1977.'],
          ['Qual e o nome do famoso Pokemon amarelo?', ['Charmander', 'Pikachu', 'Eevee', 'Jigglypuff'], 1, 'Pikachu e o mascote mais reconhecido da franquia Pokemon.'],
          ['Em qual cidade se passa principalmente a serie Friends?', ['Los Angeles', 'Chicago', 'Nova York', 'Boston'], 2, 'Friends acompanha um grupo de amigos vivendo em Nova York.']
        ],
        avancado: [
          ['Qual longa e frequentemente reconhecido como o primeiro longa-metragem de animacao tradicional amplamente distribuido?', ['Fantasia', 'Branca de Neve e os Sete Anoes', 'Pinocchio', 'Bambi'], 1, 'Branca de Neve e os Sete Anoes, de 1937, foi um marco do longa-metragem de animacao.'],
          ['Qual filme do Studio Ghibli venceu o Oscar de Melhor Animacao na cerimônia de 2003?', ['Meu Amigo Totoro', 'A Viagem de Chihiro', 'Princesa Mononoke', 'O Castelo Animado'], 1, 'A Viagem de Chihiro venceu o Oscar de Melhor Filme de Animacao na cerimônia de 2003.'],
          ['Em que ano foi lancado o primeiro filme da franquia Matrix?', ['1995', '1997', '1999', '2001'], 2, 'Matrix chegou aos cinemas em 1999 e marcou o cinema de ficcao cientifica.']
        ]
      }
    },
    {
      name: 'Conhecimentos Gerais', icon: '🧠', color: 'gold', questions: {
        facil: [
          ['Quantos dias tem uma semana?', ['5', '6', '7', '8'], 2, 'Uma semana convencional tem sete dias.'],
          ['Qual e a formula quimica da agua?', ['CO2', 'H2O', 'O2', 'NaCl'], 1, 'Cada molecula de agua tem dois atomos de hidrogenio e um de oxigenio.'],
          ['Qual direcao a bussola aponta como referencia?', ['Sul', 'Leste', 'Norte', 'Oeste'], 2, 'A bussola aponta para o norte magnetico como referencia de orientacao.']
        ],
        intermediario: [
          ['Em que ano a Organizacao das Nacoes Unidas foi fundada?', ['1919', '1939', '1945', '1955'], 2, 'A ONU foi fundada em 1945, ao fim da Segunda Guerra Mundial.'],
          ['A que temperatura a agua pura ferve ao nivel do mar, aproximadamente?', ['50 °C', '80 °C', '100 °C', '120 °C'], 2, 'Sob pressao atmosferica padrao, a agua ferve por volta de 100 graus Celsius.'],
          ['Qual e a moeda oficial do Japao?', ['Won', 'Yuan', 'Iene', 'Rupia'], 2, 'A moeda japonesa e o iene.']
        ],
        avancado: [
          ['Qual e a unidade basica do SI para corrente eletrica?', ['Volt', 'Watt', 'Ampere', 'Ohm'], 2, 'O ampere e a unidade basica do Sistema Internacional para corrente eletrica.'],
          ['Em qual camada da atmosfera se concentra a camada de ozonio?', ['Troposfera', 'Estratosfera', 'Mesosfera', 'Termosfera'], 1, 'A maior concentracao de ozonio atmosferico ocorre na estratosfera.'],
          ['A Linha Internacional de Data:', ['E perfeitamente reta', 'Acompanha sempre o Meridiano de Greenwich', 'Faz desvios para contornar paises e ilhas', 'Passa pelo Equador'], 2, 'A linha faz desvios no Pacifico para evitar dividir alguns territorios e grupos de ilhas.']
        ]
      }
    },
    {
      name: 'Ciencias', icon: '🔬', color: 'green', questions: {
        facil: [
          ['Qual planeta esta mais proximo do Sol?', ['Venus', 'Terra', 'Mercurio', 'Marte'], 2, 'Mercurio e o planeta mais proximo do Sol.'],
          ['Quantas camaras tem o coracao humano?', ['Duas', 'Tres', 'Quatro', 'Cinco'], 2, 'O coracao humano tem dois atrios e dois ventriculos.'],
          ['Qual processo permite que plantas usem luz para produzir materia organica?', ['Fermentacao', 'Fotossintese', 'Digestao', 'Evaporacao'], 1, 'Na fotossintese, plantas convertem energia luminosa em energia quimica.']
        ],
        intermediario: [
          ['Qual e o valor aproximado do pH neutro a 25 °C?', ['0', '5', '7', '14'], 2, 'A 25 graus Celsius, uma solucao neutra tem pH proximo de 7.'],
          ['Qual e a velocidade da luz no vacuo, aproximadamente?', ['30 mil km/s', '150 mil km/s', '300 mil km/s', '1 milhao km/s'], 2, 'A luz viaja no vacuo a cerca de 300 mil quilometros por segundo.'],
          ['Qual estrutura e famosa por sua forma de dupla helice?', ['RNA ribossomico', 'DNA', 'Membrana celular', 'Colageno'], 1, 'A molecula de DNA apresenta estrutura de dupla helice.']
        ],
        avancado: [
          ['Qual organela celular esta diretamente associada a producao de grande parte do ATP?', ['Lisossomo', 'Mitocondria', 'Complexo de Golgi', 'Ribossomo'], 1, 'As mitocondrias realizam etapas centrais da respiracao celular e produzem grande parte do ATP.'],
          ['O desvio para o vermelho (redshift) de galaxias distantes e uma das evidencias de:', ['Expansao do Universo', 'Rotacao da Terra', 'Fusao nuclear no Sol', 'Existencia de aneis em Saturno'], 0, 'O redshift cosmologico e uma evidencia observacional da expansao do Universo.'],
          ['Isotopos de um mesmo elemento possuem:', ['Numero de protons diferente', 'Mesmo numero de protons e diferente numero de neutrons', 'Mesmo numero de neutrons e eletrons sempre', 'Massa identica'], 1, 'Isotopos pertencem ao mesmo elemento, portanto tem o mesmo numero de protons e diferem nos neutrons.']
        ]
      }
    },
    {
      name: 'Esportes', icon: '🏆', color: 'green', questions: {
        facil: [
          ['Quantos jogadores de cada equipe iniciam uma partida de futebol em campo?', ['9', '10', '11', '12'], 2, 'Cada equipe inicia a partida com onze jogadores em campo.'],
          ['Quantos jogadores de cada equipe ficam em quadra no basquete tradicional?', ['4', '5', '6', '7'], 1, 'No basquete, cada equipe joga com cinco atletas em quadra.'],
          ['De quantos em quantos anos acontecem, normalmente, os Jogos Olimpicos de Verao?', ['2', '3', '4', '5'], 2, 'Os Jogos Olimpicos de Verao ocorrem em ciclos de quatro anos.']
        ],
        intermediario: [
          ['Quantos torneios compoem o Grand Slam de tenis?', ['2', '3', '4', '5'], 2, 'Sao quatro: Australian Open, Roland-Garros, Wimbledon e US Open.'],
          ['Apos recuperar o direito de sacar no voleibol, a equipe realiza qual movimento?', ['Rotacao no sentido horario', 'Rotacao no sentido anti-horario', 'Troca o libero pelo levantador', 'Nao realiza rotacao'], 0, 'A equipe que recupera o saque rotaciona uma posicao no sentido horario.'],
          ['Qual e a distancia oficial de uma maratona?', ['21,097 km', '40 km', '42,195 km', '50 km'], 2, 'A maratona tem distancia oficial de 42,195 quilometros.']
        ],
        avancado: [
          ['Quantas provas compoem o decatlo?', ['7', '8', '10', '12'], 2, 'O decatlo e uma competicao de atletismo composta por dez provas.'],
          ['O Tour de France e uma competicao tradicional de qual modalidade?', ['Ciclismo', 'Automobilismo', 'Esqui', 'Remo'], 0, 'O Tour de France e uma das mais importantes provas por etapas do ciclismo de estrada.'],
          ['No tenis de mesa, um game normalmente termina em 11 pontos, mas e necessario:', ['Vencer por dois pontos de diferenca', 'Vencer por tres pontos', 'Marcar exatamente 15 pontos', 'Vencer por cinco pontos'], 0, 'Com empate em 10 a 10, o game continua ate que alguem abra dois pontos de vantagem.']
        ]
      }
    },
    {
      name: 'Tecnologia', icon: '💻', color: 'blue', questions: {
        facil: [
          ['O que significa a sigla CPU?', ['Central de Processamento Unificado', 'Unidade Central de Processamento', 'Controle Principal do Usuario', 'Codigo de Programa Universal'], 1, 'CPU vem de Central Processing Unit, ou Unidade Central de Processamento.'],
          ['HTML e principalmente uma linguagem de:', ['Marcacao', 'Banco de dados', 'Programacao de baixo nivel', 'Edicao de imagem'], 0, 'HTML e uma linguagem de marcacao usada para estruturar paginas web.'],
          ['Quais algarismos formam o sistema binario?', ['0 e 1', '1 e 2', '0 a 9', 'A e B'], 0, 'O sistema binario utiliza apenas os digitos 0 e 1.']
        ],
        intermediario: [
          ['Qual caracteristica define a memoria RAM convencional?', ['E volatil', 'Armazena dados permanentemente sem energia', 'E sempre mais lenta que HD', 'So funciona para video'], 0, 'A RAM e volatil: perde os dados armazenados quando o equipamento e desligado.'],
          ['O que significa a sigla URL?', ['Universal Record Link', 'Uniform Resource Locator', 'Unified Route Language', 'User Reference Line'], 1, 'URL significa Uniform Resource Locator, o endereco de um recurso na web.'],
          ['O que e phishing?', ['Uma tecnica de compressao', 'Uma fraude para obter dados por meio de mensagens ou paginas falsas', 'Um tipo de memoria', 'Um protocolo de video'], 1, 'Phishing tenta enganar pessoas para obter senhas, dados financeiros ou outras informacoes.']
        ],
        avancado: [
          ['Na criptografia de chave publica, o sistema utiliza:', ['Uma unica chave compartilhada', 'Um par de chaves relacionadas: publica e privada', 'Somente uma senha numerica', 'Uma chave que muda a cada caractere'], 1, 'A criptografia assimetrica usa um par de chaves matematicamente relacionadas, uma publica e outra privada.'],
          ['Quantos bits possui um endereco IPv6?', ['32', '64', '128', '256'], 2, 'Um endereco IPv6 tem 128 bits.'],
          ['SQL e uma linguagem usada principalmente para:', ['Editar fotografias', 'Consultar e manipular bancos de dados relacionais', 'Criar circuitos eletricos', 'Compactar arquivos de audio'], 1, 'SQL permite consultar, inserir, atualizar e organizar dados em bancos relacionais.']
        ]
      }
    }
  ];

  function accentText(value) {
    let text = String(value);
    const words = [
      ['Matematica', 'Matem\u00e1tica'], ['Portugues', 'Portugu\u00eas'], ['Historia', 'Hist\u00f3ria'],
      ['Musica', 'M\u00fasica'], ['Ciencias', 'Ci\u00eancias'], ['Facil', 'F\u00e1cil'],
      ['Intermediario', 'Intermedi\u00e1rio'], ['Avancado', 'Avan\u00e7ado'],
      ['nao', 'n\u00e3o'], ['voce', 'voc\u00ea'], ['ate', 'at\u00e9'], ['apos', 'ap\u00f3s'],
      ['agua', '\u00e1gua'], ['pao', 'p\u00e3o'], ['paes', 'p\u00e3es'], ['bussola', 'b\u00fassola'],
      ['coracao', 'cora\u00e7\u00e3o'], ['coracoes', 'cora\u00e7\u00f5es'], ['camara', 'c\u00e2mara'],
      ['camaras', 'c\u00e2maras'], ['numero', 'n\u00famero'], ['protons', 'pr\u00f3tons'],
      ['neutrons', 'n\u00eautrons'], ['eletrons', 'el\u00e9trons'], ['quimica', 'qu\u00edmica'],
      ['organica', 'org\u00e2nica'], ['fotossintese', 'fotoss\u00edntese'], ['molecula', 'mol\u00e9cula'],
      ['moleculas', 'mol\u00e9culas'], ['decada', 'd\u00e9cada'], ['decadas', 'd\u00e9cadas'],
      ['periodo', 'per\u00edodo'], ['caracteristica', 'caracter\u00edstica'], ['caracteristicas', 'caracter\u00edsticas'],
      ['tecnica', 't\u00e9cnica'], ['tecnicas', 't\u00e9cnicas'], ['projecao', 'proje\u00e7\u00e3o'],
      ['projecoes', 'proje\u00e7\u00f5es'], ['extensao', 'extens\u00e3o'], ['regiao', 'regi\u00e3o'],
      ['direcao', 'dire\u00e7\u00e3o'], ['rotacao', 'rota\u00e7\u00e3o'], ['organizacao', 'organiza\u00e7\u00e3o'],
      ['expansao', 'expans\u00e3o'], ['producao', 'produ\u00e7\u00e3o'], ['concentracao', 'concentra\u00e7\u00e3o'],
      ['diferenca', 'diferen\u00e7a'], ['conferencia', 'confer\u00eancia'], ['cerimonia', 'cerim\u00f4nia'],
      ['historia', 'hist\u00f3ria'], ['independencia', 'independ\u00eancia'], ['revolucao', 'revolu\u00e7\u00e3o'],
      ['vitoria', 'vit\u00f3ria'], ['vitorias', 'vit\u00f3rias'], ['materias', 'mat\u00e9rias'],
      ['cafe', 'caf\u00e9'], ['sao', 's\u00e3o'], ['orgao', '\u00f3rg\u00e3o'], ['orgaos', '\u00f3rg\u00e3os'],
      ['binario', 'bin\u00e1rio'], ['vacuo', 'v\u00e1cuo'], ['evidencia', 'evid\u00eancia'], ['evidencias', 'evid\u00eancias'],
      ['pulsacao', 'pulsa\u00e7\u00e3o'], ['pressao', 'press\u00e3o'], ['atmosferica', 'atmosf\u00e9rica'],
      ['comecou', 'come\u00e7ou'], ['lancado', 'lan\u00e7ado'], ['distancia', 'dist\u00e2ncia'],
      ['raizes', 'ra\u00edzes'], ['perimetro', 'per\u00edmetro'], ['media', 'm\u00e9dia'],
      ['paises', 'pa\u00edses'], ['potencias', 'pot\u00eancias'], ['ocupacao', 'ocupa\u00e7\u00e3o'],
      ['territorios', 'territ\u00f3rios'], ['reorganizacao', 'reorganiza\u00e7\u00e3o'], ['transformacoes', 'transforma\u00e7\u00f5es'],
      ['civilizacao', 'civiliza\u00e7\u00e3o'], ['sintese', 's\u00edntese'], ['memoria', 'mem\u00f3ria'],
      ['politica', 'pol\u00edtica'], ['politicas', 'pol\u00edticas'], ['economicas', 'econ\u00f4micas'],
      ['inclusao', 'inclus\u00e3o'], ['posicao', 'posi\u00e7\u00e3o'], ['circulacao', 'circula\u00e7\u00e3o'],
      ['unificacao', 'unifica\u00e7\u00e3o'], ['simbolos', 's\u00edmbolos'], ['animacao', 'anima\u00e7\u00e3o'],
      ['distribuido', 'distribu\u00eddo'], ['cerimonia', 'cerim\u00f4nia'], ['musica', 'm\u00fasica'],
      ['Africa', '\u00c1frica'], ['Asia', '\u00c1sia'], ['America', 'Am\u00e9rica'], ['Brasilia', 'Bras\u00edlia'],
      ['Atlantico', 'Atl\u00e2ntico'], ['Mercurio', 'Merc\u00fario'], ['Venus', 'V\u00eanus'], ['Jupiter', 'J\u00fapiter'],
      ['Nino', 'Ni\u00f1o'], ['Japao', 'Jap\u00e3o'], ['Pacifico', 'Pac\u00edfico'], ['Anoes', 'An\u00f5es'],
      ['tenis', 't\u00eanis'], ['ficcao', 'fic\u00e7\u00e3o'], ['cientifica', 'cient\u00edfica'], ['helice', 'h\u00e9lice'],
      ['marcacao', 'marca\u00e7\u00e3o'], ['concordancia', 'concord\u00e2ncia'], ['preposicao', 'preposi\u00e7\u00e3o'],
      ['acao', 'a\u00e7\u00e3o'], ['personificacao', 'personifica\u00e7\u00e3o'], ['padrao', 'padr\u00e3o'],
      ['fenomeno', 'fen\u00f4meno'], ['aguas', '\u00e1guas'], ['demarcacao', 'demarca\u00e7\u00e3o'],
      ['equilibrio', 'equil\u00edbrio'], ['tridimensoes', 'dimens\u00f5es'], ['primarias', 'prim\u00e1rias'],
      ['ilusao', 'ilus\u00e3o'], ['composicao', 'composi\u00e7\u00e3o'], ['metodo', 'm\u00e9todo'],
      ['mitocondrias', 'mitoc\u00f4ndrias'], ['respiracao', 'respira\u00e7\u00e3o'], ['alguem', 'algu\u00e9m'],
      ['unico', '\u00fanico'], ['napoleonicas', 'napole\u00f4nicas'], ['expressao', 'express\u00e3o'],
      ['silaba', 's\u00edlaba'], ['tonica', 't\u00f4nica'], ['oxitona', 'ox\u00edtona'], ['paroxitona', 'parox\u00edtona'],
      ['proparoxitona', 'proparox\u00edtona'], ['oracao', 'ora\u00e7\u00e3o'], ['areas', '\u00e1reas'],
      ['cartografica', 'cartogr\u00e1fica'], ['angulos', '\u00e2ngulos'], ['sintese', 's\u00edntese'],
      ['organica', 'org\u00e2nica'], ['formula', 'f\u00f3rmula'], ['evidencia', 'evid\u00eancia'],
      ['comecou', 'come\u00e7ou'], ['associacao', 'associa\u00e7\u00e3o'], ['compoem', 'comp\u00f5em'],
      ['evidencias', 'evid\u00eancias'], ['francesa', 'francesa'], ['fugue', 'fuga'],
      ['ultima', '\u00faltima'], ['tres', 'tr\u00eas'], ['branquias', 'br\u00e2nquias'], ['retrogrado', 'retr\u00f3grado'],
      ['lancar', 'lan\u00e7ar'], ['possiveis', 'poss\u00edveis'], ['concessao', 'concess\u00e3o'], ['imaginaria', 'imagin\u00e1ria'],
      ['territorio', 'territ\u00f3rio'], ['escravidao', 'escravid\u00e3o'], ['botanico', 'bot\u00e2nico'], ['especies', 'esp\u00e9cies'],
      ['condicoes', 'condi\u00e7\u00f5es'], ['indestrutiveis', 'indestrut\u00edveis'], ['liquida', 'l\u00edquida'],
      ['cinematografica', 'cinematogr\u00e1fica'], ['Nacoes', 'Na\u00e7\u00f5es'], ['atomo', '\u00e1tomo'], ['atomos', '\u00e1tomos'],
      ['oxigenio', 'oxig\u00eanio'], ['alem', 'al\u00e9m'], ['Olimpicos', 'Ol\u00edmpicos'], ['Verao', 'Ver\u00e3o'],
      ['brasileiro', 'brasileiro'], ['frances', 'franc\u00eas'], ['afrescos', 'afrescos'], ['bussola', 'b\u00fassola'],
      ['relacao', 'rela\u00e7\u00e3o'], ['Aurea', '\u00c1urea'], ['restauracao', 'restaura\u00e7\u00e3o'], ['inicio', 'in\u00edcio'],
      ['cubicas', 'c\u00fabicas'], ['cubico', 'c\u00fabico'], ['mamiferos', 'mam\u00edferos'], ['varias', 'v\u00e1rias'],
      ['superficie', 'superf\u00edcie'], ['ligacoes', 'liga\u00e7\u00f5es'], ['hidrogenio', 'hidrog\u00eanio'],
      ['dimensoes', 'dimens\u00f5es'], ['dodecafonica', 'dodecaf\u00f4nica'], ['seculo', 's\u00e9culo'],
      ['magnetico', 'magn\u00e9tico'], ['orientacao', 'orienta\u00e7\u00e3o'], ['ozonio', 'oz\u00f4nio'],
      ['basica', 'b\u00e1sica'], ['quilometros', 'quil\u00f4metros'], ['serie', 's\u00e9rie'],
      ['super-heroi', 'super-her\u00f3i'], ['Pokemon', 'Pok\u00e9mon'], ['britanica', 'brit\u00e2nica'],
      ['presenca', 'presen\u00e7a'], ['quao', 'qu\u00e3o'], ['referencia', 'refer\u00eancia'],
      ['nivel', 'n\u00edvel'], ['galaxias', 'gal\u00e1xias'], ['cosmologico', 'cosmol\u00f3gico'],
      ['Isotopos', 'Is\u00f3topos'], ['isotopos', 'is\u00f3topos'], ['competicao', 'competi\u00e7\u00e3o'],
      ['horario', 'hor\u00e1rio'], ['necessario', 'necess\u00e1rio'], ['endereco', 'endere\u00e7o'],
      ['informacoes', 'informa\u00e7\u00f5es'], ['atmosferico', 'atmosf\u00e9rico'], ['acustica', 'ac\u00fastica'],
      ['construcao', 'constru\u00e7\u00e3o'], ['potencia', 'pot\u00eancia'], ['animais', 'animais'],
      ['publica', 'p\u00fablica'], ['eletrica', 'el\u00e9trica'], ['eletrico', 'el\u00e9trico'],
      ['volatil', 'vol\u00e1til'], ['assimetrica', 'assim\u00e9trica'], ['astronomica', 'astron\u00f4mica'],
      ['equacao', 'equa\u00e7\u00e3o'], ['solucao', 'solu\u00e7\u00e3o'], ['construcao', 'constru\u00e7\u00e3o'],
      ['qual e', 'qual \u00e9'], ['quanto e', 'quanto \u00e9'], ['onde e', 'onde \u00e9']
    ];
    for (const [from, to] of words) {
      const pattern = new RegExp('\\b' + from + '\\b', 'gi');
      text = text.replace(pattern, match => match[0] === match[0].toUpperCase() ? to.charAt(0).toUpperCase() + to.slice(1) : to);
    }
    text = text.replace(/\bQual e\b/g, 'Qual \u00e9').replace(/\bQuanto e\b/g, 'Quanto \u00e9').replace(/\bO que e\b/g, 'O que \u00e9');
    const phrases = [
      ['Um quarto de 80 e 20', 'Um quarto de 80 \u00e9 20'],
      ['10% de 240 e 24', '10% de 240 \u00e9 24'], ['5% e 12', '5% \u00e9 12'],
      ['A expressao fatorada e', 'A express\u00e3o fatorada \u00e9'],
      ['O plural de pao e paes', 'O plural de p\u00e3o \u00e9 p\u00e3es'],
      ['O verbo fazer e impessoal', 'O verbo fazer \u00e9 impessoal'],
      ['Qual fruta e considerada', 'Qual fruta \u00e9 considerada'],
      ['A banana, botanicamente, e uma baga', 'A banana, botanicamente, \u00e9 uma baga'],
      ['A pele e o maior orgao', 'A pele \u00e9 o maior \u00f3rg\u00e3o'],
      ['O Pensador e uma das', 'O Pensador \u00e9 uma das'],
      ['O violao tradicional de seis cordas e o formato', 'O viol\u00e3o tradicional de seis cordas \u00e9 o formato'],
      ['O samba e um genero', 'O samba \u00e9 um g\u00eanero'],
      ['Na fuga, um tema e apresentado', 'Na fuga, um tema \u00e9 apresentado'],
      ['A RAM e volatil', 'A RAM \u00e9 vol\u00e1til'],
      ['HTML e principalmente uma linguagem', 'HTML \u00e9 principalmente uma linguagem'],
      ['A moeda japonesa e o iene', 'A moeda japonesa \u00e9 o iene'],
      ['Qual estrutura e famosa', 'Qual estrutura \u00e9 famosa'],
      ['O desvio para o vermelho (redshift) de galaxias distantes e uma das evidencias', 'O desvio para o vermelho (redshift) de gal\u00e1xias distantes \u00e9 uma das evid\u00eancias'],
      ['O perimetro e a soma', 'O per\u00edmetro \u00e9 a soma'],
      ['A expressao fatorada e (x', 'A express\u00e3o fatorada \u00e9 (x'],
      ['O plural de pao e paes', 'O plural de p\u00e3o \u00e9 p\u00e3es'],
      ['Café tem a ultima silaba como tonica', 'Caf\u00e9 tem a \u00faltima s\u00edlaba como t\u00f4nica'],
      ['Ela e:', 'Ela \u00e9:'],
      ['Isso e personificacao', 'Isso \u00e9 personifica\u00e7\u00e3o'],
      ['haver e impessoal', 'haver \u00e9 impessoal'],
      ['O rio Amazonas chega ao oceano Atlantico', 'O rio Amazonas chega ao oceano Atl\u00e2ntico'],
      ['O deserto do Saara fica principalmente', 'O deserto do Saara fica principalmente'],
      ['O polvo possui tres coracoes: dois bombeiam sangue para as branquias e um', 'O polvo possui tr\u00eas cora\u00e7\u00f5es: dois bombeiam sangue para as br\u00e2nquias e um'],
      ['A perspectiva linear organiza linhas e pontos de fuga', 'A perspectiva linear organiza linhas e pontos de fuga'],
      ['O violao tradicional de seis cordas e o formato', 'O viol\u00e3o tradicional de seis cordas \u00e9 o formato'],
      ['O reggae esta historicamente associado', 'O reggae est\u00e1 historicamente associado'],
      ['O andamento indica quao rapido ou lento a Musica', 'O andamento indica qu\u00e3o r\u00e1pido ou lento a m\u00fasica'],
      ['A RAM e volatil', 'A RAM \u00e9 vol\u00e1til'],
      ['O equipamento e desligado', 'O equipamento \u00e9 desligado'],
      ['HTML e uma linguagem', 'HTML \u00e9 uma linguagem'],
      ['SQL e uma linguagem', 'SQL \u00e9 uma linguagem']
    ];
    for (const [from, to] of phrases) text = text.replace(from, to);
    const finalPhrases = [
      ['O perímetro e a soma', 'O perímetro é a soma'],
      ['A expressão fatorada e (x', 'A expressão fatorada é (x'],
      ['O plural de pão e pães', 'O plural de pão é pães'],
      ['Ela e:', 'Ela é:'],
      ['Café tem a última sílaba como tônica: e uma palavra', 'Café tem a última sílaba como tônica: é uma palavra'],
      ['O verbo fazer e impessoal', 'O verbo fazer é impessoal'],
      ['Os alunos e quem pratica a ação expressa pelo verbo', 'Os alunos são o sujeito, pois praticam a ação expressa pelo verbo'],
      ['Isso e personificação', 'Isso é personificação'],
      ['O perímetro e a soma', 'O perímetro é a soma'],
      ['A água tem dois atomos', 'A água tem dois átomos'],
      ['O rio Nilo foi essencial para a agricultura e a organização', 'O rio Nilo foi essencial para a agricultura e a organização'],
      ['O verbo fazer é impessoal', 'O verbo fazer é impessoal'],
      ['A banana e uma baga', 'A banana é uma baga'],
      ['A pele e o maior órgão', 'A pele é o maior órgão'],
      ['O Pensador e uma das esculturas', 'O Pensador é uma das esculturas'],
      ['O violão tradicional de seis cordas e o formato', 'O violão tradicional de seis cordas é o formato'],
      ['O samba e um gênero', 'O samba é um gênero'],
      ['A RAM e volátil', 'A RAM é volátil'],
      ['A moeda japonesa e o iene', 'A moeda japonesa é o iene'],
      ['HTML e uma linguagem', 'HTML é uma linguagem'],
      ['HTML e principalmente uma linguagem', 'HTML é principalmente uma linguagem'],
      ['SQL e uma linguagem', 'SQL é uma linguagem'],
      ['O desvio para o vermelho (redshift) de galáxias distantes e uma das evidências', 'O desvio para o vermelho (redshift) de galáxias distantes é uma das evidências']
    ];
    for (const [from, to] of finalPhrases) text = text.replace(from, to);
    text = text.replace(/\besta associado\b/gi, 'est\u00e1 associado').replace(/\besta diretamente\b/gi, 'est\u00e1 diretamente');
    return text;
  }

  const labels = { facil: 'Facil', intermediario: 'Intermediario', avancado: 'Avancado' };
  window.QUIZ_SUBJECTS = subjects.map(subject => ({
    name: accentText(subject.name),
    icon: subject.icon,
    color: subject.color,
    questions: Object.entries(subject.questions).flatMap(([difficulty, items]) => items.map(item => ({
      subject: accentText(subject.name),
      icon: subject.icon,
      color: subject.color,
      difficulty,
      difficultyLabel: accentText(labels[difficulty]),
      question: accentText(item[0]),
      options: item[1].map(accentText),
      answer: item[2],
      explanation: accentText(item[3])
    })))
  }));
})();
