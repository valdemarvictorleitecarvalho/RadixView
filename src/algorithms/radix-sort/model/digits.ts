/** The digit of a number at a place: `exp` is 1 for units, 10 for tens and so on. */
export const digitAt = (n: number, exp: number) => Math.floor(n / exp) % 10;

/** Passes that radix sort makes: one per digit of the largest value, and none when everything is zero. */
export const passCount = (values: readonly number[]) => {
  const max = Math.max(...values);
  return max === 0 ? 0 : String(max).length;
};
