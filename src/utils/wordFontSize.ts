/** Shrinks long words so they fit on one line instead of breaking in the middle */
export const wordFontSize = (text: string) => {
  const longest = Math.max(...text.split(/\s+/).map((part) => part.length));
  return `min(3rem, calc((100vw - 6rem) / ${(longest * 0.8).toFixed(1)}))`;
};
