export type CastVersion = "legacy" | "premium";

// Spread these first so an individual shot can still override any control.
export function productionCast(bodyVariant: CastVersion = "legacy") {
  const base = { season3Quality: true, bodyVariant };
  const premium = bodyVariant === "premium";
  return {
    ijal: premium
      ? { ...base, fittedHoodie: true, headStudy: "twoBlock" as const }
      : base,
    lole: premium
      ? { ...base, hairStyle: "classic" as const, eyeStyle: "alert" as const }
      : base,
    raka: base,
    dimas: base,
  };
}
