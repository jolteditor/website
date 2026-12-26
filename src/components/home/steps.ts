/** How far the page scrolls for each part of the tour, in heights of the window. */

/** From the opening until the bolt has become the menu. */
export const OPENING = 0.9;
/** For each feature. */
export const FEATURE = 0.7;
/** After the last feature, before the page goes on. */
export const REST = 0.8;

/** Where a link to a feature scrolls to: a little into its part, so that it stays when the page moves a bit. */
export const target = (index: number) => OPENING + 0.3 + FEATURE * index;
export const total = (features: number) => OPENING + FEATURE * features + REST;
