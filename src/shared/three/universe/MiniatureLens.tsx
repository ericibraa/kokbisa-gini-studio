import { profiles, type QualityProfile } from "../sets/lane/quality";
import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo } from "react";
import { DepthTexture, HalfFloatType, ShaderMaterial, Vector2, WebGLRenderTarget } from "three";
import { FullScreenQuad } from "three/examples/jsm/postprocessing/Pass.js";

const minSize = new Vector2(1, 1);

// A single linear-light pass. Opposite depth samples cancel the slope
// of flat surfaces. Reject silhouettes beyond the small occlusion radius.
const fragmentShader = `
varying vec2 vUv;
uniform sampler2D photo,depth;
uniform vec2 pixel;
uniform float nearZ,farZ,focal,focus;
float distanceAt(vec2 uv){
  return nearZ*farZ/(farZ-texture2D(depth,uv).x*(farZ-nearZ));
}
float blocked(vec2 uv,float z,float radius){
  float d=z-distanceAt(uv);
  return clamp(d/radius,-1.,1.)*(1.-smoothstep(.075,.32,abs(d)));
}
void main(){
  float z=distanceAt(vUv);
  vec3 c=texture2D(photo,vUv).rgb;
  float ao=0.;
  vec2 dir=vec2(1.,0.);
  mat2 spin=mat2(-.73737,.67549,-.67549,-.73737);
  for(int i=0;i<AO_TAPS;i++){
    dir=spin*dir;
    float r=.009+.117*float(i)/float(AO_TAPS-1);
    // Pair whole depth texels even when the HDR image is upscaled.
    vec2 offset=dir*clamp(focal*r/z,1.,45.);
    vec2 off=(UPSCALED == 1 ? round(offset) : offset)*pixel;
    ao+=max(0.,blocked(vUv+off,z,r)+blocked(vUv-off,z,r)-.1);
  }
  c*=1.-min(.53,ao*(.82/float(AO_TAPS)));
  // Gentle background falloff, with foreground rejection at hair and glasses.
  float blur=smoothstep(.13,.81,1.-focus/z)*.0055/pixel.y;
  if(blur>.4){
    vec3 sum=c;
    float weight=1.;
    for(int i=0;i<BLUR_TAPS;i++){
      dir=spin*dir;
      vec2 uv=vUv+dir*pixel*blur*sqrt((float(i)+.5)/float(BLUR_TAPS));
      float w=smoothstep(.02,.32,1.-focus/distanceAt(uv));
      sum+=texture2D(photo,uv).rgb*w;
      weight+=w;
    }
    c=sum/weight;
  }
  vec2 p=vUv-.5;
  gl_FragColor=vec4(c*(1.-.49*dot(p,p)),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export function MiniatureLens({ focus, profile = "cinematic" }: { focus: number; profile?: QualityProfile }) {
  const pass = useMemo(() => {
    const target = new WebGLRenderTarget(1, 1, {
      type: HalfFloatType,
      samples: 4,
      depthTexture: new DepthTexture(1, 1),
    });
    const material = new ShaderMaterial({
      defines: {
        UPSCALED: Number(profiles[profile].sceneScale < 1),
        AO_TAPS: profiles[profile].ao,
        BLUR_TAPS: profiles[profile].blur,
      },
      uniforms: {
        photo: { value: target.texture },
        depth: { value: target.depthTexture },
        pixel: { value: new Vector2() },
        nearZ: { value: 0 },
        farZ: { value: 0 },
        focus: { value: 0 },
        focal: { value: 0 },
      },
      vertexShader: "varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",
      fragmentShader,
    });
    return {
      target,
      material,
      quad: new FullScreenQuad(material),
      size: new Vector2(),
    };
  }, [profile]);
  useEffect(
    () => () => {
      pass.target.dispose();
      pass.material.dispose();
      pass.quad.dispose();
    },
    [pass],
  );
  useFrame(({ gl, scene, camera }) => {
    const { target, material, quad, size } = pass;
    gl.getDrawingBufferSize(size);
    // Scale only the HDR scene. Keep the depth pass, tone mapping and labels at output size.
    size.multiplyScalar(profiles[profile].sceneScale).round().max(minSize);
    target.setSize(size.x, size.y);
    const u = material.uniforms;
    u.pixel.value.set(1 / size.x, 1 / size.y);
    u.nearZ.value = camera.near;
    u.farZ.value = camera.far;
    u.focus.value = focus;
    u.focal.value = camera.projectionMatrix.elements[5] * size.y * 0.5;
    gl.setRenderTarget(target);
    gl.render(scene, camera);
    gl.setRenderTarget(null);
    quad.render(gl);
  }, 1);
  return null;
}
