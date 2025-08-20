
precision mediump float;
uniform vec3 iResolution;

void main() {
  vec2 uv = gl_FragCoord.xy / iResolution.xy;
  gl_FragColor = vec4(uv.x,uv.y, .5, 1.0);
}
