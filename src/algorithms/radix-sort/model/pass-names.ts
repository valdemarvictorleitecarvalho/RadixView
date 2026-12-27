/** Up to this many passes, each segment of the timeline has room for the name of its place. */
const NAMED = 3;

const SHORT = ['1', '10', '100', '1k', '10k', '100k'];

/** The names of the passes. With many of them the timeline shows the value of `exp` in place of the name. */
export const passNames = (places: readonly string[], passes: number) =>
  places
    .slice(0, passes)
    .map((name, pass) => ({ name, label: passes > NAMED ? (SHORT[pass] as string) : name }));
