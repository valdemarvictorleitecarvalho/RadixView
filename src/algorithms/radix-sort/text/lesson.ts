/** The lesson below the visualizer. One file for each language fills it. */
export type LessonText = {
  title: string;
  opening: readonly string[];
  sections: readonly { heading: string; paragraphs: readonly string[]; demo?: 'digit' | 'stable' }[];
  digit: { pick: string };
  stable: { before: string; keeps: string; breaks: string; result: string };
};
