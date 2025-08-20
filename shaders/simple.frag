
precision mediump float;
uniform vec3 iResolution;

void main() {
  vec2 uv = gl_FragCoord / gl_iResolution.xy
  gl_FragColor = vec4(gl_FragCoord.x/800.0, gl_FragCoord.y/600.0, 0.5, 1.0);
}
