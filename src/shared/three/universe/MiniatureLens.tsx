import { profiles, type QualityProfile } from "../sets/lane/quality";
import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo } from "react";
import {
  DepthTexture,
  HalfFloatType,
  NearestFilter,
  RGFormat,
  ShaderMaterial,
  Vector2,
  WebGLRenderTarget,
} from "three";
import { FullScreenQuad } from "three/examples/jsm/postprocessing/Pass.js";

const minSize = new Vector2(1, 1);

const depthShader = `
varying vec2 vUv;
uniform sampler2D photo,depth;
uniform vec2 pixel;
uniform float nearZ,farZ,focal,focus;
float distanceAt(vec2 uv){
  return nearZ*farZ/(farZ-texture2D(depth,uv).x*(farZ-nearZ));
}
`;

// Only the optional AO buffer is reduced. Store linear depth with the
// occlusion so reconstruction never has to soften the color image.
const occlusionShader = `${depthShader}
// Estimate the tangent plane from the nearer depth difference on each
// axis. A step across the silhouette must not tilt the receiving surface.
float slope(vec2 uv, vec2 stepUV, float z){
  float a=z-distanceAt(uv-stepUV);
  float b=distanceAt(uv+stepUV)-z;
  return abs(a)<abs(b) ? a : b;
}
float contact(vec2 offset, vec2 gradient, float z, float units){
  float dz=z-distanceAt(vUv+offset*pixel);
  float height=dz+dot(gradient,offset);
  float dist2=dot(offset,offset)*units*units+dz*dz;
  float cosine=height*inversesqrt(max(dist2,1e-8));
  return max(0.,cosine-.085)*(1.-smoothstep(.0009,.023,dist2));
}

void main(){
  float z=distanceAt(vUv);
  float ao=0.;
  // Stable, interleaved directions break up the repeated outlines of
  // nearby props without temporal noise or relying on previous frames.
  float angle=3.141593*fract(dot(mod(gl_FragCoord.xy,4.),vec2(.25,.5625)));
  vec2 dir=vec2(cos(angle),sin(angle));
  mat2 spin=mat2(-.73737,.67549,-.67549,-.73737);
  float units=z/focal;
  vec2 gradient=vec2(slope(vUv,vec2(pixel.x,0.),z),slope(vUv,vec2(0.,pixel.y),z));
  // Convert depth per texel into a view-space slope.
  float normalZ=inversesqrt(1.+dot(gradient,gradient)/(units*units));
  for(int i=0;i<AO_TAPS;i++){
    dir=spin*dir;
    float t=(float(i)+.5)/float(AO_TAPS);
    vec2 off=round(dir*max(2.,(.005+.072*t*t)/units));
    ao+=contact(off,gradient,z,units)+contact(-off,gradient,z,units);
  }
  gl_FragColor=vec4(min(.42,ao*normalZ*(.78/float(AO_TAPS))),z,0.,1.);
}`;

const fragmentShader = `${depthShader}
#if SMOOTH_AO
uniform sampler2D occlusion;
float filteredAO(float z){
  vec2 size=vec2(textureSize(occlusion,0));
  vec2 p=vUv*size-.5;
  vec2 origin=floor(p)-1.;
  // Reject depths across an edge, e.g. the phone in front of a chin.
  float total=0.,weight=0.;
  for(int y=0;y<4;y++){
    for(int x=0;x<4;x++){
      vec2 q=origin+vec2(float(x),float(y));
      vec2 sampleAO=texture2D(occlusion,(q+.5)/size).rg;
      vec2 d=q-p;
      float w=exp(-.6*dot(d,d))*(1.-smoothstep(.007,.04,abs(sampleAO.y-z)));
      total+=w*sampleAO.x;
      weight+=w;
    }
  }
  return total/max(weight,.0001);
}
#else
// Original lens. Opposite depth samples cancel the slope of flat surfaces.
float blocked(vec2 uv,float z,float radius){
  float d=z-distanceAt(uv);
  return clamp(d/radius,-1.,1.)*(1.-smoothstep(.075,.32,abs(d)));
}
#endif
void main(){
  float z=distanceAt(vUv);
  vec3 c=texture2D(photo,vUv).rgb;
  vec2 dir=vec2(1.,0.);
  mat2 spin=mat2(-.73737,.67549,-.67549,-.73737);
#if SMOOTH_AO
  c*=1.-filteredAO(z);
  // Keep the same first blur sample as the original lens.
  for(int i=0;i<AO_TAPS;i++) dir=spin*dir;
#else
  float ao=0.;
  for(int i=0;i<AO_TAPS;i++){
    dir=spin*dir;
    float r=.009+.117*float(i)/float(AO_TAPS-1);
    // Pair whole depth texels even when the HDR image is upscaled.
    vec2 offset=dir*clamp(focal*r/z,1.,45.);
    vec2 off=(UPSCALED == 1 ? round(offset) : offset)*pixel;
    ao+=max(0.,blocked(vUv+off,z,r)+blocked(vUv-off,z,r)-.1);
  }
  c*=1.-min(.53,ao*(.82/float(AO_TAPS)));
#endif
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

export function MiniatureLens({
  focus,
  profile = "cinematic",
  smoothAO = false,
}: {
  focus: number;
  profile?: QualityProfile;
  smoothAO?: boolean;
}) {
  const pass = useMemo(() => {
    const target = new WebGLRenderTarget(1, 1, {
      type: HalfFloatType,
      samples: 4,
      depthTexture: new DepthTexture(1, 1),
    });
    const material = new ShaderMaterial({
      defines: {
        SMOOTH_AO: Number(smoothAO),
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
      vertexShader:
        "varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",
      fragmentShader,
    });
    const ao = smoothAO
      ? new WebGLRenderTarget(1, 1, {
          type: HalfFloatType,
          format: RGFormat,
          depthBuffer: false,
          minFilter: NearestFilter,
          magFilter: NearestFilter,
        })
      : null;
    const aoMaterial = ao
      ? new ShaderMaterial({
          defines: { AO_TAPS: profiles[profile].ao * 2 },
          uniforms: { ...material.uniforms },
          vertexShader: material.vertexShader,
          fragmentShader: occlusionShader,
        })
      : null;
    if (ao) material.uniforms.occlusion = { value: ao.texture };
    return {
      ao,
      aoMaterial,
      aoQuad: aoMaterial ? new FullScreenQuad(aoMaterial) : null,
      target,
      material,
      quad: new FullScreenQuad(material),
      size: new Vector2(),
    };
  }, [profile, smoothAO]);
  useEffect(
    () => () => {
      pass.ao?.dispose();
      pass.aoMaterial?.dispose();
      pass.aoQuad?.dispose();
      pass.target.dispose();
      pass.material.dispose();
      pass.quad.dispose();
    },
    [pass],
  );
  useFrame(({ gl, scene, camera }) => {
    const { target, material, quad, size } = pass;
    gl.getDrawingBufferSize(size);
    // Scene color and depth share the profile scale. Composite at output size.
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
    if (pass.ao && pass.aoQuad) {
      // One AO texel per 3x3 HDR texels. Keep full precision for scene color.
      pass.ao.setSize(Math.ceil(size.x / 3), Math.ceil(size.y / 3));
      gl.setRenderTarget(pass.ao);
      pass.aoQuad.render(gl);
    }
    gl.setRenderTarget(null);
    quad.render(gl);
  }, 1);
  return null;
}
