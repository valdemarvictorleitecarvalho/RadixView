import type { LessonText } from './lesson';

export const lessonEs: LessonText = {
  title: 'La sonrisa de la Gioconda',
  opening: [
    'Hoy tenemos la misión de destripar algo que ni Machado de Assis habría imaginado que existiría algún día: el magnánimo Radix Sort. Su lógica es clara y sencilla, pero la implementación parece esquiva y disimulada a primera vista. Ya sabes, como la sonrisa de la Gioconda.',
    'Desterremos esa confusión. ¡Allá vamos!',
  ],
  sections: [
    {
      heading: 'Introducción',
      paragraphs: [
        'Radix Sort está en el estante de los algoritmos lineales. Como diría un gran filósofo del fútbol brasileño, juega en otra liga. Pero calma, aprendiz de Don Quijote: vamos a dejar este mundo un poco menos de color de rosa.',
        'La idea es no comparar nunca dos números. Los separa por una cifra cada vez, normalmente de la menos significativa a la más significativa (sí, don llevacontrarias, también se puede al revés). Elige una posición y mira qué cifra entra en juego:',
      ],
      demo: 'digit',
    },
    {
      heading: 'El secreto es la estabilidad',
      paragraphs: [
        'Cada pasada tiene que ser estable: los números con la misma cifra siguen en el orden en que estaban. Eso es lo que conserva el trabajo de las pasadas anteriores. Sin ello, ordenar las decenas desordena las unidades que acabas de colocar:',
      ],
      demo: 'stable',
    },
    {
      heading: 'Complejidad',
      paragraphs: [
        'Con n números, k cifras en el mayor y una base r (10 en el sistema decimal), cada pasada cuesta O(n + r) y el total es O(k × (n + r)).',
        'Si k y r son constantes, puedes darte el gusto de matemático carnicero y pasarles el cuchillo: queda O(n). Pero con números muy largos k crece, y nuestro querido Merge Sort, que como Roma divide y vencerás y es O(n log n), puede salir ganando.',
        'Los números negativos quedan fuera de esta versión: el signo no es una cifra que participe en las pasadas. El cero se trata como cualquier otro.',
      ],
    },
    {
      heading: 'Conclusión',
      paragraphs: [
        'Sayonara, baby. Ya dominas Radix Sort: repite las pasadas cuantas veces quieras, activa el desafío y después escríbelo por tu cuenta, para asegurarte de que lo entendiste todo.',
      ],
    },
  ],
  digit: { pick: 'Posición' },
  stable: {
    before: 'Después de la pasada de las unidades',
    keeps: 'Decenas, de forma estable',
    breaks: 'Decenas, sin estabilidad',
    result: 'Resultado',
  },
};
