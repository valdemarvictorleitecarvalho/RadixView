# Plano: RadixView redesign  (spec: docs/specs/redesign.md)

Todas as fatias são `delegado`, a pedido do autor. Cada uma termina com `pnpm check` verde, funciona de 320px a desktop e vira um commit.

- [x] F0: protótipos para aprovação (direção visual)
      Cobre: R10, R11        Teste: revisão visual em celular e desktop, claro e escuro
      Arquivos prováveis: docs/prototypes/
      Trilha: delegado
- [x] F1: esqueleto em React no lugar do webpack, com pipeline local e remoto
      Cobre: R14 / CA11      Teste: `pnpm check && pnpm test:e2e`
      Arquivos prováveis: package.json, src/app, .husky/, .github/workflows/ci.yml, sonar-project.properties
      Trilha: delegado
- [x] F2: identidade aprovada: tokens, cabeçalho, rodapé, tema claro e escuro
      Cobre: R10, R13 / CA8  Teste: `pnpm test:e2e theme`
      Arquivos prováveis: src/shared/design, src/features/theme
      Trilha: delegado
- [x] F3: três idiomas, um endereço cada, páginas pré-renderizadas
      Cobre: R9 / CA8        Teste: `pnpm test i18n && pnpm test:e2e language`
      Arquivos prováveis: src/features/i18n, src/config/locales.ts
      Trilha: delegado
- [x] F4: digitar números e percorrer os passos do algoritmo (sem voos)
      Cobre: R1, R12 / CA1, CA10   Teste: `pnpm test radix-sort player`
      Arquivos prováveis: src/features/player, src/algorithms/radix-sort/model
      Trilha: delegado
- [x] F5: voo dos números, dígito destacado e narração
      Cobre: R2, R3 / CA2    Teste: `pnpm test:e2e stage`
      Arquivos prováveis: src/algorithms/radix-sort/components
      Trilha: delegado
- [x] F6: player completo: tocar, velocidade, linha do tempo, passada, teclado
      Cobre: R4 / CA3        Teste: `pnpm test player && pnpm test:e2e player`
      Arquivos prováveis: src/features/player
      Trilha: delegado
- [x] F7: debugger em Java, JavaScript e Python, ritmo por linha
      Cobre: R5 / CA4, CA5   Teste: `pnpm test listings`
      Arquivos prováveis: src/features/debugger, src/algorithms/radix-sort/listings
      Trilha: delegado
- [x] F8: lição abaixo do visualizador, nos três idiomas
      Cobre: R8              Teste: `pnpm test:e2e lesson`
      Arquivos prováveis: src/algorithms/radix-sort/lesson
      Trilha: delegado
- [x] F9: modo contagem
      Cobre: R6 / CA6        Teste: `pnpm test counting && pnpm test listings`
      Arquivos prováveis: src/algorithms/radix-sort
      Trilha: delegado
- [x] F10: modo desafio
      Cobre: R7 / CA7        Teste: `pnpm test:e2e challenge`
      Arquivos prováveis: src/features/player, src/features/challenge
      Trilha: delegado
- [x] F11: auditoria (axe, Lighthouse, tamanhos de tela), revisão independente e PR
      Cobre: R11 / CA9       Teste: `pnpm verify`
      Lighthouse mobile em /pt-br/ (local): 100 desempenho, 100 acessibilidade; LCP 0,9 s, CLS 0,001.
      Trilha: delegado
- [x] F12: Vercel no ar, depois desativar o GitHub Pages e apagar `gh-pages`
      Cobre: R15             Teste: abrir o endereço novo; o antigo responde 404
      Trilha: delegado (a importação na Vercel é sua)

Depois de tudo: README, em uma sessão à parte.

## Decisões tomadas no caminho
- O código exibido tem que fazer o que a tela mostra: cada modo (baldes, contagem) tem sua listagem.
- Idiomas e pré-renderização seguem o portfólio (React Router, um endereço por idioma).
- Commits sem linha de coautor.
- Visual aprovado em 2026-12-26: `docs/prototypes/Main.dc.html` é a referência (cartaz; algarismos gigantes como baldes; degradê `#9dffab` → `#00b49c`; Google Sans Flex arredondada; espaçamento 8/16/24/32/64).
- Animação em transições CSS, sem a biblioteca Motion: o protótipo mostrou que basta, e respeita `prefers-reduced-motion` com uma regra.
- Os exemplos prontos viraram um seletor, para os controles caberem em uma linha e o player ficar na primeira tela.
- O avanço por passada na tela é o nome de cada passada na linha do tempo (Shift+setas no teclado).
- Depois do spec-review: com mais de 3 passadas a linha do tempo mostra o valor de `exp` (1, 10, 100, 1k…); `maior`, `exp` e `dígito` aparecem junto da narração; CA11 passou a dizer "pull request ou push na main".
- Ajuste pedido depois do PR: os `select` nativos viraram um menu que é a extensão do botão, e os grupos de opção usam um seletor com marcador deslizante (`shared/ui/{dropdown,segmented}`).
- A geometria do visualizador não depende da lista nem do modo: o palco reserva a altura do exemplo Clássico, o array usa passo fixo e a frase e a linha em execução têm altura reservada. O palco só cresce com mais de 6 números no mesmo balde ou, no celular, com mais de 8 números.
- Ao trocar a lista, o palco não é recriado: só os números entram de novo, e a área do palco desliza até a nova altura (`shared/ui/glide`).
