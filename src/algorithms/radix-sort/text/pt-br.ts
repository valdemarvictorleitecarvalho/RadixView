import type { RadixMessages } from './messages';

/** "Milhares" is the only masculine place. */
const de = (place: string) => (place === 'milhares' ? `dos ${place}` : `das ${place}`);
const a = (place: string) => (place === 'milhares' ? `aos ${place}` : `às ${place}`);

export const ptBr: RadixMessages = {
  controls: {
    title: 'Radix Sort, passo a passo',
    numbers: 'Números, separados por vírgula',
    shuffle: 'Sortear números',
    sort: 'Ordenar',
    examples: 'Exemplos prontos',
    errors: {
      invalid: (token) => `"${token}" não é um número inteiro sem sinal.`,
      tooLarge: (token) => `${token} passa de 999999, o maior que cabe aqui.`,
      tooFew: () => 'Digite pelo menos 2 números.',
      tooMany: () => 'Digite no máximo 12 números.',
    },
    challenge: 'Desafio',
    answers: 'Escolha de 0 a 9',
    code: {
      heading: 'O código, linha a linha',
      peek: 'Linha em execução',
      language: 'Linguagem do código',
      rhythm: 'Avançar',
      byNumber: 'por número',
      byLine: 'por linha',
      show: 'Ver o código',
      hide: 'Esconder o código',
    },
  },
  player: {
    previous: 'Passo anterior',
    play: 'Tocar',
    pause: 'Pausar',
    next: 'Próximo passo',
    timeline: 'Linha do tempo',
    speed: 'Velocidade',
    goToPass: (pass) => `Ir para a passada: ${pass}`,
  },
  examples: { classic: 'Clássico', repeated: 'Repetidos', zeros: 'Com zeros', large: 'Seis dígitos' },
  places: ['unidades', 'dezenas', 'centenas', 'milhares', 'dezenas de milhar', 'centenas de milhar'],
  variables: { max: 'maior', exp: 'exp', digit: 'dígito' },
  modes: { label: 'Como separar os números', buckets: 'Baldes', counting: 'Contagem' },
  challenge: {
    bucket: (n) => `Para qual balde vai ${n}?`,
    counter: (n) => `Qual contador ${n} aumenta?`,
    right: (digit) => `Isso, é o ${digit}.`,
    wrong: (n, place, digit) => `Não: o dígito ${de(place)} de ${n} é ${digit}, então é o ${digit}.`,
  },
  say: {
    count: (n, place, digit) =>
      `${n}: o dígito ${de(place)} é ${digit}, então o contador ${digit} ganha mais um.`,
    sum: (digit, total) =>
      `Somar com o anterior: até o dígito ${digit} há ${total} ${total === 1 ? 'número' : 'números'}.`,
    place: (n, index) => `De trás para frente: ${n} vai para a posição ${index} da saída.`,
    copy: () => 'Copiar a saída de volta para o array.',
    pass: (pass, place) => `Passada ${pass}: olhar só a casa ${de(place)}.`,
    push: (n, place, digit) => `${n}: o dígito ${de(place)} é ${digit}, então vai para o balde ${digit}.`,
    pushShort: (n, place) => `${n} não chega ${a(place)}, então conta como 0 e vai para o balde 0.`,
    collect: (digit, n, index) => `Recolher do balde ${digit}: ${n} volta para a posição ${index}.`,
    done: (passes, sorted) => {
      if (passes === 0) return `Pronto. Era tudo zero, não houve o que ordenar: ${sorted}.`;
      const unit = passes > 1 ? 'passadas' : 'passada';
      return `Pronto. Ordenado em ${passes} ${unit}: ${sorted}.`;
    },
  },
};
