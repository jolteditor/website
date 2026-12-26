/** The logo's bolt: seven lines of code with two words each. All lengths are in the bolt's own unit. */
export const WIDTH = 36;
export const HEIGHT = 56;
/** From the top of one line to the top of the next. */
export const PITCH = 8.4;
export const WORD_HEIGHT = 5.6;
export const GAP = 2.4;

export type Color = 'white' | 'yellow';

export interface Line {
  left: number;
  width: number;
  words: [{ width: number; color: Color }, { width: number; color: Color }];
}

const line = (left: number, width: number, first: number, firstColor: Color, secondColor: Color): Line => ({
  left,
  width,
  words: [
    { width: first, color: firstColor },
    { width: width - first - GAP, color: secondColor },
  ],
});

export const LINES: Line[] = [
  line(16, 20, 6, 'yellow', 'white'),
  line(11, 20, 11, 'white', 'yellow'),
  line(6, 20, 6, 'white', 'white'),
  line(0, 36, 14, 'yellow', 'white'),
  line(12, 20, 11, 'white', 'yellow'),
  line(7, 20, 6, 'yellow', 'white'),
  line(2, 20, 11, 'white', 'white'),
];
