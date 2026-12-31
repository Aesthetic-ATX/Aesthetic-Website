/**
 * The roller door over a photo, drawn with plain WebGL2 (no library). From prototypes/artist-1230/src/door.js.
 * It gives a little, waits while you read it, then goes up, once, in about four seconds, and removes itself.
 * Returns a function that stops and clears everything, or null if the browser has no WebGL2.
 */
const SKY = "#66CCFF"; // --sky, the logo's blue. Not violet: there is nothing to press.
const F = 3.1716, C1 = 1.62, IDLE = 0.13, UP = 2.3, SLAT = 2 / 11.4; // the door is 2 units tall and stands F from the camera
const READ = 1400; // time to read "Doors open at 10:30" before it goes up
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

const VS = `#version 300 es
precision highp float;in vec2 uv;uniform float lift,time,heave,asp,cz,dy,box;out vec3 vP;out vec2 vS;
const float SL=${SLAT.toFixed(6)},RO=.19,P=1.81;
void main(){vec3 q;float x=uv.x*2.-1.;
 if(box>.5)q=vec3(x*4.,.81+uv.y*1.4,-.4);else{
 float s=uv.y*2.5;vS=vec2(uv.x,s);float k=floor(s/SL),f=fract(s/SL),p=s+lift;
 // every slat shakes a little as the door is hauled
 float z=.014*sin(3.14159*f)+heave*.018*sin(k*2.4+time*38.+x*3.);
 if(p<P)q=vec3(x,p-1.,z);else{float a=(p-P)/RO,r=RO-.0035*a+z;q=vec3(x,P-1.+r*sin(a),-RO+r*cos(a));}}
 vec3 v=vec3(q.x*asp,q.y+dy,q.z-cz);vP=v;gl_Position=vec4(v.x*${F}/asp,v.y*${F},(-v.z*20.05-2.)/19.95,-v.z);}`;
const FS = `#version 300 es
precision highp float;in vec3 vP;in vec2 vS;uniform sampler2D map;uniform float cell,box;out vec4 o;const float SL=${SLAT.toFixed(6)};
void main(){if(box>.5){o=vec4(0.,0.,0.,1.);return;}
 vec3 n=normalize(cross(dFdx(vP),dFdy(vP)));if(n.z<0.)n=-n;
 vec3 c=vS.y<2.?texture(map,vec2(vS.x,vS.y/2.)).rgb:vec3(.4,.8,1.);
 float sh=smoothstep(.925,.15,dot(n,normalize(vec3(0.,.22,1.)))),r=.8*sqrt(sh);
 float d=length(fract(mat2(.7071,-.7071,.7071,.7071)*gl_FragCoord.xy/cell)-.5),w=1.2/cell;
 c=mix(vec3(0.),c,smoothstep(r-w,r+w,d+(sh<.004?1.:0.)));
 float f=fract(vS.y/SL),e=fwidth(vS.y/SL);if(vS.y>.26)c*=1.-smoothstep(.022+e,.022,min(f,1.-f));o=vec4(c,1.);}`;

/** The lettering, painted once per size. Tracked by hand: Safari on iPhone ignores ctx.letterSpacing. */
function paint(w: number, h: number) {
  const k = Math.min(2048 / w, 3), c = document.createElement("canvas");
  c.width = w * k; c.height = h * k;
  const g = c.getContext("2d")!;
  g.scale(k, k);
  g.fillStyle = SKY; g.fillRect(0, 0, w, h);
  const bar = Math.max(28, h * 0.125), pad = w * 0.05, fs = Math.min(w * 0.18, h * 0.27), lh = fs * 0.86, tr = -0.045 * fs;
  g.font = `700 ${fs}px Jost`; g.fillStyle = "#000";
  const wid = (s: string) => g.measureText(s).width + tr * (s.length - 1);
  const put = (s: string, x: number, y: number) =>
    [...s].forEach((ch, i) => g.fillText(ch, x + g.measureText(s.slice(0, i + 1)).width - g.measureText(ch).width + tr * i, y));
  const top = h * 0.09, base = top + (h - bar - top - lh * 2 - fs * 0.72) / 2 + fs * 0.72;
  put("Doors", pad, base);
  put("open at", (w - wid("open at")) / 2, base + lh);
  put("10:30", w - pad - wid("10:30"), base + lh * 2);
  g.fillRect(0, h - bar, w, bar);
  const f = clamp(h * 0.04, 11, 19), hw = f * 3.4;
  g.strokeStyle = "#fff"; g.lineWidth = Math.max(2, f * 0.17);
  g.strokeRect((w - hw) / 2, h - bar / 2 - f * 0.32, hw, f * 0.64);
  return c;
}

/** A spring that keeps its speed when it is sent somewhere new, so the two pulls run into each other. */
function spring() {
  return {
    x: 0, to: 0, v: 0, d: 1,
    go(to: number, d: number) { this.to = to; this.d = d; },
    step(dt: number) {
      const w = (2 * Math.PI) / this.d;
      for (let i = 0; i < 4; i++) {
        this.v += ((-w * w * (this.x - this.to) - 2 * w * this.v) * dt) / 4;
        this.x += (this.v * dt) / 4;
      }
      if (Math.abs(this.v) < 0.004 && Math.abs(this.x - this.to) < 0.0008) { this.x = this.to; this.v = 0; return false; }
      return true;
    },
  };
}

export function hangDoor(box: HTMLElement, bay: HTMLElement): (() => void) | null {
  const cv = document.createElement("canvas");
  const gl = cv.getContext("webgl2", { antialias: true, alpha: true });
  if (!gl) return null;
  const img = bay.querySelector("img");

  const pr = gl.createProgram()!;
  for (const [type, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]] as const) {
    const sh = gl.createShader(type)!;
    gl.shaderSource(sh, src); gl.compileShader(sh); gl.attachShader(pr, sh);
  }
  gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null; // the photo stays
  gl.useProgram(pr);
  const U = Object.fromEntries(["lift", "time", "heave", "asp", "cz", "dy", "box", "cell"].map((n) => [n, gl.getUniformLocation(pr, n)]));

  const NX = 32, NY = 360, vs: number[] = [], ix: number[] = [];
  for (let j = 0; j <= NY; j++) for (let i = 0; i <= NX; i++) vs.push(i / NX, j / NY);
  for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const a = j * (NX + 1) + i, b = a + NX + 1; ix.push(a, a + 1, b, b, a + 1, b + 1); }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vs), gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(ix), gl.STATIC_DRAW);
  const uv = gl.getAttribLocation(pr, "uv");
  gl.enableVertexAttribArray(uv); gl.vertexAttribPointer(uv, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.enable(gl.DEPTH_TEST);

  const lift = spring(), walk = spring();
  let time = 0, last = 0, asp = 1, raf = 0, timer = 0, open = false, gone = false;

  function draw() {
    if (!gl) return;
    const k = walk.x;
    gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform1f(U.lift, lift.x); gl.uniform1f(U.time, time); gl.uniform1f(U.heave, Math.min(1, Math.abs(lift.v) * 0.16));
    gl.uniform1f(U.asp, asp); gl.uniform1f(U.cz, F + (C1 - F) * k); gl.uniform1f(U.dy, 0.6 * k);
    // the dark behind the door first, then the door
    gl.uniform1f(U.box, 1); gl.depthMask(false); gl.drawElements(gl.TRIANGLES, ix.length, gl.UNSIGNED_SHORT, 0);
    gl.depthMask(true); gl.uniform1f(U.box, 0); gl.drawElements(gl.TRIANGLES, ix.length, gl.UNSIGNED_SHORT, 0);
    if (img) img.style.transform = `scale(${1 + 0.05 * k})`; // you step in under the door
  }
  function clear() {
    if (gone) return;
    gone = true;
    cancelAnimationFrame(raf); clearTimeout(timer); see.disconnect(); arrive.disconnect();
    cv.remove(); box.hidden = true;
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
  }
  function frame(n: number) {
    raf = 0;
    const dt = Math.min(0.032, Math.max(0, n - last) / 1000);
    last = n; time = (time + dt) % 1000;
    let on = lift.step(dt);
    if (open && lift.x > 1.2 && !walk.to) walk.go(1, 1.2);
    on = walk.step(dt) || on;
    if (open && lift.x > 2.1 && walk.x > 0.998) { walk.x = 1; on = false; }
    draw();
    if (on) raf = requestAnimationFrame(frame);
    else if (open) clear(); // up and gone: only the photo is left
  }
  const wake = () => { if (!raf && !gone) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  function size() {
    const w = bay.clientWidth, h = bay.clientHeight, r = Math.min(devicePixelRatio, 2);
    if (!w || !h || gone || !gl) return;
    cv.width = w * r; cv.height = h * r; asp = w / h;
    gl.uniform1f(U.cell, (w <= 400 ? 4 : 5.5) * r);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, paint(w, h)); gl.generateMipmap(gl.TEXTURE_2D);
    draw();
  }

  const see = new ResizeObserver(size);
  const arrive = new IntersectionObserver((e) => {
    if (!e.at(-1)?.isIntersecting) return;
    arrive.disconnect();
    lift.go(IDLE, 1.1); wake();
    timer = window.setTimeout(() => { open = true; lift.go(UP, 3); wake(); }, READ);
  }, { threshold: 0.55 });
  cv.addEventListener("webglcontextlost", clear);
  box.append(cv); box.hidden = false;
  size(); see.observe(bay);
  document.fonts.load("700 100px Jost").then(size, () => {});
  arrive.observe(bay);
  return clear;
}
