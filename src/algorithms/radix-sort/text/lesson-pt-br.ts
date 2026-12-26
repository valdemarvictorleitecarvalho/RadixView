import type { LessonText } from './lesson';

export const lessonPtBr: LessonText = {
  title: 'Olhos de Capitu',
  opening: [
    'Hoje temos a missão de destrinchar e perscrutar, para sermos comparáveis (em bom tom) a Bentinho, algo que nem Machado de Assis imaginaria que um dia existiria: o magnânimo Radix Sort. A lógica é clara e simplória, mas a implementação é oblíqua e dissimulada à primeira vista. Sabe como é, tipo os olhos de Capitu.',
    'Exilar-nos-emos dessa confusão, a contragosto de Gonçalves Dias. Vamos lá!',
  ],
  sections: [
    {
      heading: 'Introdução',
      paragraphs: [
        'O Radix Sort está na prateleira dos algoritmos lineares. Ou seja, como diria o filósofo contemporâneo nacional que joga com os urubus da Gávea, é "oto patamá". Mas calma lá, aprendiz de Dom Quixote: vamos deixar esse mundo um pouco menos cor de rosa.',
        'A ideia é nunca comparar dois números. Ele os separa por um dígito de cada vez, em geral do menos significativo para o mais significativo (ok, senhor do contra, dá para fazer ao contrário). Escolha uma casa e veja qual dígito entra em jogo:',
      ],
      demo: 'digit',
    },
    {
      heading: 'O segredo é a estabilidade',
      paragraphs: [
        'Cada passada precisa ser estável: quem tem o mesmo dígito continua na ordem em que estava. É isso que preserva o trabalho das passadas anteriores. Sem isso, ordenar as dezenas bagunça as unidades que você acabou de arrumar:',
      ],
      demo: 'stable',
    },
    {
      heading: 'Complexidade',
      paragraphs: [
        'Sendo n a quantidade de números, k o número de dígitos do maior e r a base (10, no sistema decimal), cada passada custa O(n + r) e o total é O(k × (n + r)).',
        'Se k e r forem constantes, pode se esbaldar com a sua mania de matemático açougueiro e passar a faca: fica O(n). Mas com números muito longos, k cresce, e aí o nosso querido Merge Sort, que como Roma divide para conquistar e é O(n log n), pode sair na frente.',
        'Números negativos ficam de fora desta versão: o sinal não é um dígito que entre nas passadas. O zero é tratado normalmente.',
      ],
    },
    {
      heading: 'Conclusão',
      paragraphs: [
        'Hasta la vista, baby. Agora você domina o Radix: volte às passadas quantas vezes quiser, ligue o desafio e depois implemente por conta própria, para garantir que entendeu tudo.',
      ],
    },
  ],
  digit: { pick: 'Casa' },
  stable: {
    before: 'Depois da passada das unidades',
    keeps: 'Dezenas, de forma estável',
    breaks: 'Dezenas, sem estabilidade',
    result: 'Resultado',
  },
};
