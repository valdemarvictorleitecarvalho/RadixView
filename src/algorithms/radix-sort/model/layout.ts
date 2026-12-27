import type { Place } from '@/features/visualizer';

/** A point of the stage, in pixels. */
export type Point = { x: number; y: number };

/** Sizes and positions of the stage for one width. */
export type Layout = {
  height: number;
  chip: { width: number; height: number; font: number };
  /** Top left corner of a chip at a place. */
  position: (place: Place) => Point;
  /** Area of a bucket or counter. */
  box: (digit: number) => { left: number; top: number; width: number; height: number };
  /** Top left corner of each slot of the array and of the output. */
  slot: (zone: 'array' | 'output', index: number) => Point;
};

type Options = {
  width: number;
  /** How many values there are. */
  count: number;
  /** Digits of the largest value. */
  digits: number;
  /** Most values that one bucket ever holds. */
  deepest: number;
  mode: 'buckets' | 'counting';
};

/** Narrower than this, the stage wraps: four values per row and two rows of five buckets. */
export const NARROW = 600;

/*
 * The stage keeps the same geometry whatever the values are, so that changing the list or the mode moves nothing.
 * These are the sizes it reserves, taken from the classic example.
 */
/** Slots of the array that a wide stage is divided in, and rows of it that a phone keeps. */
const SLOTS = 10;
const ROWS = 2;
/** Values that one bucket can hold before the stage has to grow. */
const DEEP = 6;

/** Everything is derived from the width, so twelve numbers of six digits fit a phone of 320 pixels. */
export function layoutFor({ width, count, digits, deepest, mode }: Options): Layout {
  const narrow = width < NARROW;
  const perRow = narrow ? 4 : count;
  const columns = narrow ? 5 : 10;
  const column = width / columns;
  // Whole pixels, so that rounding never makes one distance differ from the next.
  const cell = Math.floor(width / (narrow ? perRow : Math.max(count, SLOTS)));
  // A shorter list keeps the same distance between slots, and stays centred.
  const margin = (width - perRow * cell) / 2;

  const chipWidth = Math.min(narrow ? 72 : 104, Math.floor(Math.min(column, cell)) - 4);
  // A digit takes 0.6em; the rest of the chip is its margin.
  const sizeFor = (places: number) =>
    Math.min(narrow ? 24 : 34, Math.floor(chipWidth / (places * 0.6 + 0.3)));
  const font = sizeFor(Math.max(digits, 3));
  // Long numbers are written smaller, but their rows stay as tall.
  const chipHeight = Math.max(sizeFor(3), 20);
  const row = chipHeight + 26;
  const rows = Math.max(Math.ceil(count / perRow), narrow ? ROWS : 1);
  const tray = rows * row;

  const counting = mode === 'counting';
  const numeral = narrow ? 80 : 84;
  const bucketRows = narrow ? 2 : 1;
  // Room above a bucket for the values it holds.
  const held = (Math.max(DEEP, deepest) - 1) * chipHeight + 10;
  // A counter needs less, and the rest goes to the output, so that both modes are as tall.
  const counter = Math.max(chipHeight + 24, held - Math.floor((tray + 16) / bucketRows));
  const stack = counting ? counter : held;
  const bottom = tray + bucketRows * (stack + numeral);

  const origin = (digit: number) => ({
    x: (digit % columns) * column,
    y: tray + Math.floor(digit / columns) * (stack + numeral),
  });
  const slot = (zone: 'array' | 'output', index: number): Point => ({
    x: Math.round(margin + (index % perRow) * cell + (cell - chipWidth) / 2),
    y: (zone === 'array' ? 0 : bottom + 16) + Math.floor(index / perRow) * row + 4,
  });

  return {
    height: counting ? bottom + 16 + tray : bottom,
    chip: { width: chipWidth, height: chipHeight, font },
    slot,
    box: (digit) => {
      const { x, y } = origin(digit);
      return { left: x + 3, top: y + stack, width: column - 6, height: numeral };
    },
    position: (place) => {
      if (place.zone !== 'bucket') return slot(place.zone, place.index);
      const { x, y } = origin(place.bucket);
      return {
        x: Math.round(x + (column - chipWidth) / 2),
        y: y + stack - chipHeight - 4 - place.index * chipHeight,
      };
    },
  };
}
