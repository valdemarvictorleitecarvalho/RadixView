# RadixView redesign

## Contexto
Visualizador de Radix Sort feito para Estrutura de Dados (UFCG) em HTML, JS e webpack. No celular não funciona (menu, visualizador e botão do diálogo saem da tela em 390px), a animação troca os baldes de uma vez sem mostrar o movimento, e o código Java do texto (counting sort) não corresponde à animação (baldes).

## Objetivo
Quem nunca viu o algoritmo entende o Radix Sort vendo cada número se mover e a linha de código correspondente, em qualquer tela, em três idiomas. Identidade própria, baseada no verde-esmeralda, no cinza claro e no balde.

## Fora de escopo
Outros algoritmos (só a estrutura para recebê-los), números negativos, contas, backend, redirecionamento do endereço antigo, README (fica para depois).

## Requisitos
- R1 Entrada: um campo de texto, 2 a 12 inteiros de 0 a 999999, com sortear e exemplos prontos.
- R2 Animação: um número por vez sai do array, vai ao balde e volta na ordem 0 a 9, com o dígito da vez destacado.
- R3 Narração: uma frase por passo explica o movimento, com `maior`, `exp` e `dígito` visíveis.
- R4 Player: tocar, pausar, velocidade, avançar e voltar por número e por passada, linha do tempo arrastável, teclado.
- R5 Debugger: código em Java, JavaScript e Python, à escolha, com a linha em execução destacada e ritmo "por número" (padrão) ou "por linha". No celular, recolhido abaixo da animação.
- R6 Modo contagem: counting sort (contagem, soma acumulada, saída), com seu próprio código nas três linguagens.
- R7 Modo desafio (desligado por padrão): perguntar o balde antes de o número se mover.
- R8 Lição: o texto "Sobre" abaixo do visualizador, com a mesma voz, revisado, piadas adaptadas em cada idioma, com pequenas demonstrações.
- R9 Idiomas pt-BR, en e es, um endereço para cada, escolha pelo navegador, menu com bandeira e nome.
- R10 Tema claro e escuro, sem piscar na carga, lembrado.
- R11 Responsivo de 320px a desktop, sem rolagem horizontal da página.
- R12 Extensível: um novo algoritmo entra com seu próprio endereço e usa o mesmo player, sem mudar o player.
- R13 Rodapé: nome, portfólio, GitHub, LinkedIn e a disciplina de Estrutura de Dados da UFCG.
- R14 Qualidade: TSDoc, Biome, testes, Sonar, hooks locais (Husky) e CI no GitHub Actions.
- R15 Publicação na Vercel; depois que estiver no ar, GitHub Pages desativado e branch `gh-pages` apagada.

## Critérios de aceitação
- CA1 (R1) Dado "170, 45, -3", quando envio, então vejo o erro apontando `-3` e a ordenação anterior continua.
- CA2 (R2, R3) Dado um passo de distribuição, quando avanço, então só um número se move, até o balde do dígito destacado, e a frase cita número, casa e balde.
- CA3 (R4) Dado qualquer passo, quando volto e avanço, então o estado é idêntico ao anterior.
- CA4 (R5) Dado cada listagem das três linguagens, quando o CI a executa, então ela devolve o array ordenado.
- CA5 (R5) Dado qualquer passo, quando troco de linguagem, então a linha destacada é a equivalente.
- CA6 (R6) Dado o modo contagem, quando termino, então o resultado é igual ao do modo baldes e a ordem entre dígitos iguais se mantém.
- CA7 (R7) Dado o desafio ligado, quando erro o balde, então vejo por quê e o número vai ao balde certo.
- CA8 (R9, R10) Dado um idioma e um tema escolhidos, quando recarrego, então continuam.
- CA9 (R11) Dado 320, 390, 768 e 1440px, quando ordeno 12 números de 6 dígitos, então nada é cortado.
- CA10 (R12) Dado o player, quando um teste registra um algoritmo falso, então ele é reproduzido sem alterar o player.
- CA11 (R14) Dado um pull request ou um push na main, então lint, tipos, testes, build e testes de navegador rodam no CI.

## Casos de borda
Zeros e todos iguais (nenhuma ou uma passada); repetidos (estabilidade); número mais curto que a casa atual (dígito 0, mostrado); já ordenado; separadores variados (vírgula, espaço, ponto e vírgula); `prefers-reduced-motion` (sem voos, o estado muda direto); editar a entrada durante a reprodução (volta ao início).

## Plano de testes
`pnpm check` (tipos, lint, Vitest, build) e `pnpm test:e2e` (Playwright com axe, em celular e desktop). Cobertura mínima de 80% no código de `model/`. Metas, herdadas do portfólio: Lighthouse mobile ≥ 95 em desempenho e 100 em acessibilidade.

## Riscos e perguntas em aberto
- Direção visual: aprovada; ver `docs/prototypes/Main.dc.html`.
- Precisa de você: criar o projeto no SonarCloud e o secret `SONAR_TOKEN`; importar o repositório na Vercel.
- 12 números com 6 dígitos em 320px é o caso mais apertado; se não couber, o limite no celular volta a ser discutido.
