import { useMemo } from "react";
import * as THREE from "three";

/**
 * Reusable ready-to-swap kraft coffee sleeve CanvasTexture for sponsor easter egg ("BELUM DI-SPONSOR").
 * Swap `label` (or plug a brand logo later) without touching scene geometry.
 */
export function useCoffeeSleeveTexture(
  label = "BELUM DI-SPONSOR",
  subLabel = "slot kopi ?",
): THREE.CanvasTexture {
  return useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 192;
    const ctx = canvas.getContext("2d")!;

    ctx.fillStyle = "#c89264";
    ctx.fillRect(0, 0, 512, 192);

    // Subtle matte kraft horizontal edge trim
    ctx.fillStyle = "#a36c42";
    ctx.fillRect(0, 0, 512, 12);
    ctx.fillRect(0, 180, 512, 12);

    // Repeat front/back sized tightly inside the visible front cylinder arc
    for (const cx of [128, 384]) {
      ctx.save();
      ctx.strokeStyle = "rgba(250, 243, 224, 0.9)";
      ctx.setLineDash([6, 4]);
      ctx.lineWidth = 3;
      ctx.strokeRect(cx - 88, 42, 176, 108);
      ctx.restore();

      ctx.fillStyle = "#181412";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = "900 16px system-ui, -apple-system, sans-serif";
      ctx.fillText(label, cx, 82);

      ctx.fillStyle = "#fffbeb";
      ctx.font = "800 15px system-ui, -apple-system, sans-serif";
      ctx.fillText(subLabel, cx, 118);
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }, [label, subLabel]);
}
