import { useMemo, type PropsWithChildren } from "react";
import { MeshStandardMaterial } from "three";
import { random } from "remotion";
import { useCanvasTexture } from "../../StudioBase3D";
import { ClayLibrary, type Finish } from "../locations/Clay";
import { lane } from "./map";

// One periodic height field at several scales. The same field cuts the
// reflected highlight and varies pigment in the recessed areas.
function plaster(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const image = ctx.createImageData(w, h);
  const values = new Float32Array(w * h);
  for (const n of [4, 16, 64, 256]) {
    const grid = Array.from({ length: n * n }, (_, i) => random(n * 100000 + i) - 0.5);
    const sample = (i: number, j: number) => grid[(j % n) * n + (i % n)];
    for (let i = 0; i < values.length; i++) {
      const u = ((i % w) * n) / w,
        v = (Math.floor(i / w) * n) / h;
      const x = Math.floor(u),
        y = Math.floor(v),
        a = u - x,
        b = v - y;
      const row = (j: number) => sample(x, j) * (1 - a) + sample(x + 1, j) * a;
      values[i] += (row(y) * (1 - b) + row(y + 1) * b) * (n === 256 ? 92 : 64);
    }
  }
  values.forEach((v, i) => image.data.set([128 + v, 128 + v, 128 + v, 255], 4 * i));
  ctx.putImageData(image, 0, 0);
}

const timber = new Set(["#74392b", "#995239", "#ae673c", "#ac6742", "#7c4933", "#e49a4a", "#ce8040", "#623936"]);
const fired = new Set(["#ca5b3a", "#ad4830", "#ba5434", "#cf623d", "#d16138", "#c45732", "#dc7045"]);
export function MiniatureSet({ children }: PropsWithChildren) {
  const grain = useCanvasTexture("plaster", 256, 256, plaster, {
    isColor: false,
    repeat: [2, 2],
  });
  const surface = useMemo<Finish>(
    () => (color) => {
      const wood = timber.has(color),
        roof = fired.has(color);
      const mat = new MeshStandardMaterial({
        color,
        roughness: wood ? 0.6 : roof ? 0.76 : 0.89,
        bumpMap: grain,
        bumpScale: wood ? 0.002 : 0.003,
      });
      mat.customProgramCacheKey = () => (wood ? "wood" : roof ? "tile" : "plaster");
      mat.onBeforeCompile = (shader) => {
        // Local coordinates in world units keep pores round on scaled boxes.
        shader.vertexShader = shader.vertexShader.replace(
          "#include <uv_vertex>",
          `
        #include <uv_vertex>
        vec3 dims=vec3(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz),length(modelMatrix[2].xyz));
        vec3 p=position*dims;
        vec3 n=abs(normal);
        vec2 plane=n.z>n.y && n.z>n.x?p.xy:n.y>n.x?p.xz:p.zy;
        ${wood ? "if(dims.y>dims.x) plane=plane.yx;" : ""}
        vBumpMapUv=plane*${wood ? "vec2(0.57,4.5)" : "vec2(1.28)"}+modelMatrix[3].xy;
      `,
        );
        shader.fragmentShader = shader.fragmentShader.replace(
          "#include <color_fragment>",
          `
        #include <color_fragment>
        float relief=texture2D(bumpMap,vBumpMapUv).r-0.5;
        diffuseColor.rgb*=1.0+relief*0.78;
        ${
          wood
            ? `float rings=sin(46.*vBumpMapUv.y+3.*texture2D(bumpMap,vBumpMapUv*.19).r);
          diffuseColor.rgb*=0.92+0.083*rings;`
            : roof
              ? `float course=fract(vBumpMapUv.y*1.65);
          diffuseColor.rgb*=0.68+0.32*smoothstep(0.,.14,course);`
              : ""
        }
      `,
        );
      };
      return mat;
    },
    [grain],
  );
  return <ClayLibrary surface={surface}>{children}</ClayLibrary>;
}

// Offset cement pavers with a narrow terracotta soldier course, worn
// bevels and darker sand where the shoulder meets the open drain.
function paving(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.fillStyle = "#67564b";
  ctx.fillRect(0, 0, w, h);
  let seed = 338;
  const r = () => random(++seed);
  for (let j = 0; j < 16; j++) {
    for (let i = -1; i < 8; i++) {
      const side = j === 0 || j === 15;
      const x = 128 * i + (j % 2) * 64,
        y = j * 64;
      const path = (offset: number, c: string) => {
        ctx.fillStyle = c;
        ctx.beginPath();
        ctx.roundRect(x + 1, y + offset, 126, 60, 5);
        ctx.fill();
      };
      path(1, side ? "#e2aa70" : "#decab1");
      path(
        3,
        (side ? ["#ab7052", "#b97557", "#af6747"] : ["#bcaa96", "#ae9e8d", "#bfae99", "#b6a392", "#b7a693"])[
          Math.floor(r() * (side ? 3 : 5))
        ],
      );
      for (let k = 0; k < 30; k++) {
        ctx.fillStyle = k % 2 ? "#50382024" : "#fff3ce40";
        ctx.fillRect(x + 5 + r() * 114, y + 5 + r() * 50, r() * 5, 1 + r() * 2);
      }
    }
  }
  const wash = ctx.createLinearGradient(0, 0, 0, h);
  ["#39271276", "#71521e0a", "#fde2bf17", "#39271200", "#4233136b"].forEach((c, i) => wash.addColorStop(i / 4, c));
  ctx.fillStyle = wash;
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 44; i++) {
    ctx.fillStyle = ["#89592d", "#d89638", "#979138", "#ad7136"][i % 4];
    ctx.beginPath();
    ctx.ellipse(
      r() * w,
      (i % 2 ? h : 0) + (i % 2 ? -1 : 1) * r() ** 3 * 180,
      4 + 11 * r(),
      2 + 4 * r(),
      r() * 6,
      0,
      Math.PI * 2,
    );
    ctx.fill();
  }
}
export function Pavers() {
  const width = lane.junction + 12;
  const map = useCanvasTexture("gang", 1024, 1024, paving, {
    repeat: [width / 3.6, 1],
  });
  return (
    <mesh receiveShadow position={[lane.junction - width / 2, 0, 4.2]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[width, 3.6]} />
      <meshStandardMaterial map={map} bumpMap={map} bumpScale={0.011} roughness={0.94} />
    </mesh>
  );
}
