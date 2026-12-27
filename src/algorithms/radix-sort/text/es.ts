import type { RadixMessages } from './messages';

/** "Millares" is the only masculine place. */
const the = (place: string) => (place === 'millares' ? `los ${place}` : `las ${place}`);

export const es: RadixMessages = {
  controls: {
    title: 'Radix Sort, paso a paso',
    numbers: 'Números, separados por coma',
    shuffle: 'Sortear números',
    sort: 'Ordenar',
    examples: 'Ejemplos listos',
    errors: {
      invalid: (token) => `"${token}" no es un número entero sin signo.`,
      tooLarge: (token) => `${token} pasa de 999999, el mayor que cabe aquí.`,
      tooFew: () => 'Escribe al menos 2 números.',
      tooMany: () => 'Escribe como máximo 12 números.',
    },
    challenge: 'Desafío',
    answers: 'Elige del 0 al 9',
    code: {
      heading: 'El código, línea a línea',
      peek: 'Línea en ejecución',
      language: 'Lenguaje del código',
      rhythm: 'Avanzar',
      byNumber: 'por número',
      byLine: 'por línea',
      show: 'Ver el código',
      hide: 'Ocultar el código',
    },
  },
  player: {
    previous: 'Paso anterior',
    play: 'Reproducir',
    pause: 'Pausar',
    next: 'Paso siguiente',
    timeline: 'Línea de tiempo',
    speed: 'Velocidad',
    goToPass: (pass) => `Ir a la pasada: ${pass}`,
  },
  examples: { classic: 'Clásico', repeated: 'Repetidos', zeros: 'Con ceros', large: 'Seis dígitos' },
  places: ['unidades', 'decenas', 'centenas', 'millares', 'decenas de millar', 'centenas de millar'],
  variables: { max: 'mayor', exp: 'exp', digit: 'cifra' },
  modes: { label: 'Cómo separar los números', buckets: 'Cubetas', counting: 'Conteo' },
  challenge: {
    bucket: (n) => `¿A qué cubeta va ${n}?`,
    counter: (n) => `¿Qué contador aumenta ${n}?`,
    right: (digit) => `Eso es, el ${digit}.`,
    wrong: (n, place, digit) => `No: la cifra de ${the(place)} de ${n} es ${digit}, así que es el ${digit}.`,
  },
  say: {
    count: (n, place, digit) =>
      `${n}: su cifra de ${the(place)} es ${digit}, así que el contador ${digit} suma uno.`,
    sum: (digit, total) =>
      `Sumar el anterior: hasta la cifra ${digit} hay ${total} ${total === 1 ? 'número' : 'números'}.`,
    place: (n, index) => `De atrás hacia adelante: ${n} va a la posición ${index} de la salida.`,
    copy: () => 'Copiar la salida de vuelta al array.',
    pass: (pass, place) => `Pasada ${pass}: mirar solo la cifra de ${the(place)}.`,
    push: (n, place, digit) =>
      `${n}: su cifra de ${the(place)} es ${digit}, así que va a la cubeta ${digit}.`,
    pushShort: (n, place) => `${n} no llega a ${the(place)}, así que cuenta como 0 y va a la cubeta 0.`,
    collect: (digit, n, index) => `Recoger de la cubeta ${digit}: ${n} vuelve a la posición ${index}.`,
    done: (passes, sorted) => {
      if (passes === 0) return `Listo. Todo eran ceros, no había nada que ordenar: ${sorted}.`;
      const unit = passes > 1 ? 'pasadas' : 'pasada';
      return `Listo. Ordenado en ${passes} ${unit}: ${sorted}.`;
    },
  },
};
