// Fixed per shot. No frame history or camera-relative shadow grid.
export const profiles = {
  cinematic: { streetMap: 2048, counterMap: 2048, ao: 10, blur: 16, sceneScale: 1 },
  production: { streetMap: 1536, counterMap: 1024, ao: 7, blur: 12, sceneScale: 5 / 6 },
} as const;
export type QualityProfile = keyof typeof profiles;
