// Level 2 · Coordinates: UVs and varyings
// Use it with the same App.jsx from level 0.
// A varying is the tunnel between shaders: same type and same name in both.

export const vertex = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;
  varying float vHeight;

  void main() {
    vUv = uv; // send the UV to the fragment shader

    // position is read-only, so we copy it first
    vec3 pos = position;

    // the wave travels along x
    // pos.z += sin(pos.x * 4.0 + uTime * 2.0) * 0.15;

    // "What if" answer: a second wave along y, with another frequency
    pos.z += sin(pos.y * 6.0 + uTime) * 0.1;

    vHeight = pos.z; // send the height to the fragment shader

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`

export const fragment = /* glsl */ `
   varying float vHeight;

   void main() {
    vec3 deep = vec3(0.05, 0.25, 0.45); // valleys
    vec3 foam = vec3(0.60, 0.90, 1.00); // crests

    // height goes from -0.15 to 0.15: remap it to 0..1
    float t = vHeight * 3.0 + 0.5;

    gl_FragColor = vec4(mix(deep, foam, t), 1.0);
  }
`