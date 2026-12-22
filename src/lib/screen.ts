/**
 * The hero screen: one full-width quad whose fragment shader brings in the portrait and the name in
 * small tiles, row by row, the way data arrives. In place, the portrait is the photograph as it is; only
 * its outer edge stays in tiles, fading into the ground. The page's own layout drives it. The <img> and the
 * <h1> sit in the DOM where the screen should show them; this file measures both, so every breakpoint
 * is plain CSS and the page still reads normally when WebGL is missing.
 *
 * It only draws while something changes (the rows arriving, the pointer moving).
 */

const VERTEX = `
attribute vec2 a;
void main() { gl_Position = vec4(a, 0., 1.); }
`;

const FRAGMENT = `
precision highp float;

uniform vec2 uSize;      // canvas, css px
uniform float uDpr;
uniform float uHero;     // hero height: below it the last rows break up over the page
uniform float uTile;     // css px
uniform vec2 uGrid;      // tiles across, tiles down
uniform vec4 uPhotoBox;  // x, y, w, h of the portrait, css px
uniform float uPhotoFoot;// how much of the portrait's lower edge breaks up
uniform sampler2D uPhoto;
uniform sampler2D uName; // one texel per tile
uniform vec2 uPointer;
uniform float uForce;
uniform float uLoaded;   // 0 nothing yet, 1 every row in place

const vec3 GROUND = vec3(.051, .086, .114);
const vec3 WHITE = vec3(.945, .957, .965);
const vec3 ACCENT = vec3(.260, .470, 1.);

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float nameAt(vec2 tile) { return texture2D(uName, (tile + .5) / uGrid).a; }

void main() {
  vec2 p = vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y) / uDpr;
  vec2 g = vec2(p.x, p.y - uHero) / uTile;
  vec2 tile = floor(g);
  vec2 f = abs(fract(g) - .5);
  float grain = hash(tile);
  // Rows break into runs a few tiles long, so every loose edge reads as data, not as noise.
  float run = hash(vec2(floor(tile.x / 7. + hash(vec2(tile.y, 5.)) * 7.), tile.y));

  if (tile.y >= 0.) {
    float left = 1. - (p.y - uHero) / (uSize.y - uHero);
    gl_FragColor = vec4(GROUND, 1.) * step(run, pow(left, 1.7)) * step(.001, uLoaded);
    return;
  }

  vec2 away = p - uPointer;
  float reach = dot(away, away);
  float glow = uForce * exp(-reach / 26000.);
  float open = smoothstep(.45, .9, glow);
  float soft = .5 / (uTile * uDpr);
  float side = mix(.40, .53, open);
  float lit = 1. - smoothstep(side - soft, side + soft, max(f.x, f.y));

  float row = tile.y + uGrid.y;
  vec3 base = GROUND * (1. + .30 * lit * grain) + ACCENT * glow * lit * grain * .34;

  // Rows arrive from alternate sides, each a little behind the one above.
  float pass = clamp((uLoaded * (uGrid.y + 26.) - row) / 26., 0., 1.);
  float along = (tile.x + .5) / uGrid.x;
  if (mod(row, 2.) > .5) along = 1. - along;
  if (along > pass) {
    float tip = smoothstep(.045, 0., along - pass) * step(.001, pass) * lit;
    gl_FragColor = vec4(mix(base, ACCENT, tip), 1.);
    return;
  }

  // Round the pointer the rows of the name slip sideways, the further the bluer.
  vec2 here = vec2(tile.x, row);
  float slip = floor((hash(vec2(row, 9.)) - .5) * 18. * glow + .5);
  if (nameAt(here + vec2(slip, 0.)) > .5) {
    gl_FragColor = vec4(mix(WHITE, ACCENT, min(abs(slip) / 6., 1.)) * mix(.74, 1., lit), 1.);
    return;
  }

  vec2 centre = vec2((tile.x + .5) * uTile, (tile.y + .5) * uTile + uHero);
  vec2 uv = (centre - uPhotoBox.xy) / uPhotoBox.zw;
  float inPhoto = smoothstep(.0, .30, uv.x) * smoothstep(1., .74, uv.x) * smoothstep(-.02, .12, uv.y)
                * smoothstep(1., 1. - uPhotoFoot, uv.y);
  // Loose ends of the picture stay clear of the letters.
  float near = nameAt(here + vec2(3., 0.)) + nameAt(here - vec2(3., 0.))
             + nameAt(here + vec2(0., 3.)) + nameAt(here - vec2(0., 3.));
  if (inPhoto < .03 + .42 * run || near > .5) {
    gl_FragColor = vec4(base, 1.);
    return;
  }

  vec3 sharp = texture2D(uPhoto, (p - uPhotoBox.xy) / uPhotoBox.zw).rgb;
  float real = max(smoothstep(.34, .80, inPhoto), open);
  vec3 tiled = texture2D(uPhoto, uv).rgb * (.94 + .12 * grain) * mix(.62, 1.04, lit);
  // The ground comes up through the picture's edge, so it has no outline.
  gl_FragColor = vec4(mix(base, mix(tiled, sharp, real), smoothstep(.02, .72, inPhoto)), 1.);
}
`;

type ScreenParts = {
  hero: HTMLElement;
  canvas: HTMLCanvasElement;
  photo: HTMLImageElement;
  /** One element per line of the name. */
  lines: HTMLElement[];
};

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)!;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS) && !gl.isContextLost()) {
    throw new Error(gl.getShaderInfoLog(shader) ?? 'Shader did not compile');
  }
  return shader;
}

/** Starts the screen. Resolves to a stop function, or null when this browser cannot draw it. */
export async function startScreen({ hero, canvas, photo, lines }: ScreenParts, signal: AbortSignal) {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: false, powerPreference: 'low-power' });
  if (!gl) return null;

  const nameStyle = getComputedStyle(lines[0]);
  const nameFont = (size: number) => `${nameStyle.fontWeight} expanded ${size}px ${nameStyle.fontFamily}`;
  await Promise.all([photo.decode(), document.fonts.load(nameFont(100), 'Anthony')]);
  if (signal.aborted) return null;

  const program = gl.createProgram()!;
  gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX));
  gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FRAGMENT));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, 'a');
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);

  const at = (name: string) => gl.getUniformLocation(program, name);
  const u = {
    size: at('uSize'), dpr: at('uDpr'), hero: at('uHero'), tile: at('uTile'), grid: at('uGrid'),
    box: at('uPhotoBox'), foot: at('uPhotoFoot'), pointer: at('uPointer'), force: at('uForce'),
    loaded: at('uLoaded'),
  };

  const texture = (unit: number, filter: number) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
  };
  texture(0, gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, photo);
  gl.uniform1i(at('uPhoto'), 0);
  texture(1, gl.NEAREST);
  gl.uniform1i(at('uName'), 1);

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nameSheet = document.createElement('canvas');
  const state = { loaded: still ? 1 : 0, force: 0, target: 0, x: 0, y: 0, start: 0, last: 0, frame: 0, visible: true };

  const measure = () => {
    const box = hero.getBoundingClientRect();
    const style = getComputedStyle(hero);
    const width = hero.clientWidth;
    const height = box.height;
    const total = canvas.clientHeight;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(total * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);

    const tile = parseFloat(style.getPropertyValue('--tile'));
    const cols = Math.ceil(width / tile);
    const rows = Math.ceil(height / tile);
    const picture = photo.getBoundingClientRect();
    gl.uniform2f(u.size, width, total);
    gl.uniform1f(u.dpr, dpr);
    gl.uniform1f(u.hero, height);
    gl.uniform1f(u.tile, tile);
    gl.uniform2f(u.grid, cols, rows);
    gl.uniform4f(u.box, picture.left - box.left, picture.top - box.top, picture.width, picture.height);
    gl.uniform1f(u.foot, parseFloat(style.getPropertyValue('--photo-foot')));

    // The name, drawn so that one pixel is one tile.
    nameSheet.width = cols;
    nameSheet.height = rows;
    const ink = nameSheet.getContext('2d')!;
    ink.setTransform(1 / tile, 0, 0, 1 / tile, 0, rows - height / tile);
    for (const line of lines) {
      const place = line.getBoundingClientRect();
      ink.font = nameFont(parseFloat(getComputedStyle(line).fontSize));
      const { fontBoundingBoxAscent: ascent, fontBoundingBoxDescent: descent } = ink.measureText('A');
      const baseline = place.top - box.top + (ascent * place.height) / (ascent + descent);
      // Every letter starts on a whole tile, at least one clear tile after the last, or small sizes run together.
      let x = place.left - box.left;
      let end = -Infinity;
      for (const letter of line.textContent ?? '') {
        const { width: advance, actualBoundingBoxLeft: before, actualBoundingBoxRight: after } = ink.measureText(letter);
        const start = Math.max(Math.round((x - before) / tile), end + 1);
        end = start + Math.ceil((before + after) / tile);
        x = start * tile + before;
        ink.fillText(letter, x, baseline);
        x += advance;
      }
    }
    gl.activeTexture(gl.TEXTURE1);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, nameSheet);
  };

  const draw = (now: number) => {
    state.frame = 0;
    const dt = Math.min((now - (state.last || now)) / 1000, 0.05);
    state.last = now;
    if (state.loaded < 1) {
      state.start ||= now;
      const t = Math.min((now - state.start) / 2300, 1);
      state.loaded = 1 - Math.pow(1 - t, 1.7);
    }
    state.force += (state.target - state.force) * (1 - Math.exp(-dt * 9));
    if (Math.abs(state.force - state.target) < 0.002) state.force = state.target;

    gl.uniform2f(u.pointer, state.x, state.y);
    gl.uniform1f(u.force, state.force);
    gl.uniform1f(u.loaded, state.loaded);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    if (state.loaded < 1 || state.force !== state.target) request();
    else state.last = 0;
  };
  const request = () => {
    if (!state.frame && state.visible) state.frame = requestAnimationFrame(draw);
  };

  const resize = new ResizeObserver(() => {
    measure();
    request();
  });
  resize.observe(hero);

  const seen = new IntersectionObserver(([entry]) => {
    state.visible = entry.isIntersecting;
    request();
  });
  seen.observe(canvas);

  if (!still) {
    hero.addEventListener('pointermove', (event) => {
      if (event.pointerType === 'touch') return;
      const box = hero.getBoundingClientRect();
      state.x = event.clientX - box.left;
      state.y = event.clientY - box.top;
      state.target = 1;
      request();
    }, { signal });
    hero.addEventListener('pointerleave', () => {
      state.target = 0;
      request();
    }, { signal });
  }

  return () => {
    resize.disconnect();
    seen.disconnect();
    cancelAnimationFrame(state.frame);
  };
}
