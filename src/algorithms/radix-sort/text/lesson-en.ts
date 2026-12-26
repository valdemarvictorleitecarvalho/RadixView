import type { LessonText } from './lesson';

export const lessonEn: LessonText = {
  title: "Mona Lisa's smile",
  opening: [
    'Today our mission is to dissect something not even Machado de Assis could have imagined would exist one day: the magnanimous radix sort. Its logic is clear and simple, but its implementation looks sly and elusive at first sight. You know, like the smile of the Mona Lisa.',
    'Let us banish that confusion. Off we go!',
  ],
  sections: [
    {
      heading: 'Introduction',
      paragraphs: [
        'Radix sort sits on the shelf of linear algorithms. As a great Brazilian football philosopher would say, it is in a whole different league. But easy there, apprentice Don Quixote: let us make this world a little less rosy.',
        'The idea is to never compare two numbers. It separates them by one digit at a time, usually from the least significant to the most (yes, contrarian, it can be done the other way too). Pick a place and see which digit is in play:',
      ],
      demo: 'digit',
    },
    {
      heading: 'The secret is stability',
      paragraphs: [
        'Every pass has to be stable: numbers with the same digit stay in the order they were in. That is what keeps the work of the earlier passes. Without it, sorting the tens scrambles the ones you have just arranged:',
      ],
      demo: 'stable',
    },
    {
      heading: 'Complexity',
      paragraphs: [
        'With n numbers, k digits in the largest one and a base r (10 in decimal), each pass costs O(n + r) and the whole sort is O(k × (n + r)).',
        'If k and r are constants, you may go full butcher on the constants and chop them off: it becomes O(n). With very long numbers, though, k grows, and our dear merge sort, which like Rome divides to conquer and is O(n log n), can come out ahead.',
        'Negative numbers are left out of this version: the sign is not a digit that takes part in the passes. Zero is treated like any other number.',
      ],
    },
    {
      heading: 'Conclusion',
      paragraphs: [
        'Hasta la vista, baby. You now master radix sort: go through the passes as often as you like, turn the challenge on, and then write it yourself to make sure it all sank in.',
      ],
    },
  ],
  digit: { pick: 'Place' },
  stable: {
    before: 'After the pass on the ones',
    keeps: 'Tens, stable',
    breaks: 'Tens, not stable',
    result: 'Result',
  },
};
