# QUIZ ARENA

Jogo de perguntas e respostas para navegador, com multijogador local por turnos, cronômetros configuráveis, três dificuldades, categorias selecionáveis, avatares e ranking persistente no dispositivo.

## Como jogar

1. Abra `index.html` no navegador ou publique a pasta no GitHub Pages.
2. Adicione de 1 a 6 jogadores e escolha um avatar para cada pessoa.
3. Em **Editar**, escolha a dificuldade, o tempo por pergunta, o tempo total da partida e as matérias.
4. Clique em **Começar partida**.
5. Resposta correta soma pontos e mantém a vez. Resposta errada ou tempo esgotado passa a vez para o próximo jogador.

## Publicar no GitHub Pages

1. Crie um repositório no GitHub.
2. Envie todos os arquivos e a pasta `assets` para a raiz do repositório. O arquivo `index.html` precisa ficar na raiz.
3. No repositório, abra **Settings > Pages**.
4. Em **Build and deployment**, selecione **Deploy from a branch**.
5. Escolha a branch `main` e a pasta `/ (root)`, depois salve.
6. Aguarde o GitHub Pages publicar o endereço do jogo.

Não é necessário Node.js, instalação, banco de dados ou variáveis de ambiente.

## Arquivos

- `index.html`: entrada do jogo.
- `styles.css`: identidade visual responsiva, com foco em mobile.
- `app.js`: lobby, jogadores, avatares, cronômetros, pontuação, ranking e fluxo da partida.
- `questions.js`: banco original de perguntas.
- `questions-expansion.js`: banco complementar com 1.440 entradas adicionais. Edite este arquivo para revisar ou ampliar o conteúdo.
- `manifest.webmanifest` e `sw.js`: suporte a instalação e cache offline em hospedagem HTTPS.
- `assets/favicon.svg`: ícone do jogo.

## Ranking e privacidade

O ranking, os nomes dos jogadores e as configurações ficam salvos no `localStorage` do navegador. Assim, continuam disponíveis quando o jogo é aberto novamente no mesmo navegador e aparelho. O ranking não é sincronizado entre dispositivos e pode ser apagado se os dados do navegador forem removidos.

## Banco de perguntas

O banco possui 1.548 entradas de perguntas em 12 categorias e três níveis de dificuldade: 108 perguntas originais e 1.440 entradas complementares. Cada entrada inclui quatro alternativas e uma explicação exibida após a resposta. O banco complementar usa 20 conteúdos-base por categoria, apresentados em diferentes formulações e distribuídos entre os três níveis; por isso, há variações de enunciado sobre alguns mesmos fatos. Revise e amplie `questions-expansion.js` antes de usar o jogo como material didático formal.

## Licença

Projeto entregue para uso e modificação pelo usuario.
