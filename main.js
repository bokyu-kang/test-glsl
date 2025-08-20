

async function loadShaderSource(url) {
  const response = await fetch(url);
  return await response.text();
}

// 프로그램 링크
function createProgram(gl, vShader, fShader) {
  const program = gl.createProgram();
  gl.attachShader(program, vShader);
  gl.attachShader(program, fShader);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error(gl.getProgramInfoLog(program));
  }
  return program;
}
// 셰이더 생성 유틸
function createShader(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error(gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
  }
  return shader;
}
async function main() {

	const canvas = document.getElementById("glcanvas");
	const gl = canvas.getContext("webgl");

	// 크기 맞추기
	canvas.width = window.innerWidth;
	canvas.height = window.innerHeight;
	gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);

	// 정점 셰이더 (위치만 넘김)
	const vertexShaderSource = await loadShaderSource('shaders/simple.vert');

	// 프래그먼트 셰이더 (그라데이션 색상)
	const fragmentShaderSource = await loadShaderSource('shaders/simple.frag');


	const vertexShader = createShader(gl, gl.VERTEX_SHADER, vertexShaderSource);
	const fragmentShader = createShader(gl, gl.FRAGMENT_SHADER, fragmentShaderSource);

	const program = createProgram(gl, vertexShader, fragmentShader);
	gl.useProgram(program);

	// 정점 데이터 (전체 화면을 커버하는 두 삼각형)
	const positionBuffer = gl.createBuffer();
	gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
	gl.bufferData(
		gl.ARRAY_BUFFER,
		new Float32Array([
			-1, -1,
			 1, -1,
			-1,  1,
			-1,  1,
			 1, -1,
			 1,  1,
		]),
		gl.STATIC_DRAW
	);

	const positionLocation = gl.getAttribLocation(program, "a_position");
	gl.enableVertexAttribArray(positionLocation);
	gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);
  const resolutionLocation = gl.getUniformLocation(program, "iResolution");
  gl.uniform3f(resolutionLocation, canvas.width, canvas.height, 1.0);

	// 드로우
	gl.drawArrays(gl.TRIANGLES, 0, 6);
}
main();
