// The brand gradient, blue (#4B66FF) to orange (#E6A53C), blended the way CSS "in oklch" does it: the hue
// turns through violet and rose instead of passing through grey, with the middle softened a little so it
// isn't too bright. SVG gradients can't be told to do any of that, so the in-between colours are worked out
// here and given as stops. Change either end and these need redoing.
export const BRAND_STOPS: [offset: number, color: string][] = [
  [0, "#4B66FF"],
  [0.125, "#8065DC"],
  [0.25, "#9B69BA"],
  [0.375, "#AA6EA1"],
  [0.5, "#B67591"],
  [0.625, "#C47D84"],
  [0.75, "#D48573"],
  [0.875, "#E2925A"],
  [1, "#E6A53C"],
];
