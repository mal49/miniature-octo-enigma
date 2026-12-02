"use client";

import { useEffect, useRef } from "react";

const VERT = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

/**
 * A rainbow arc rising from the bottom-left corner, as in the hero still: red
 * on the outer edge through violet on the inner, smoky and grainy. The arc
 * sways, its density drifts, its spectrum shimmers, and it leans toward the
 * pointer.
 */
const FRAG = `
precision mediump float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uPointer;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = p * 2.02 + vec2(1.7, 9.2);
    a *= 0.5;
  }
  return v;
}

float stop(float s, float at, float w) { float k = (s - at) / w; return exp(-k * k); }

// 0 = outer edge (red) -> 1 = inner edge (violet)
vec3 spectrum(float s) {
  return vec3(0.95, 0.13, 0.07) * stop(s, 0.04, 0.15)
       + vec3(1.00, 0.42, 0.06) * stop(s, 0.24, 0.12)
       + vec3(0.88, 0.74, 0.16) * stop(s, 0.41, 0.10)
       + vec3(0.28, 0.62, 0.30) * stop(s, 0.57, 0.12)
       + vec3(0.20, 0.30, 0.78) * stop(s, 0.75, 0.12)
       + vec3(0.52, 0.22, 0.72) * stop(s, 0.94, 0.14);
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float t = uTime;

  vec2 p = uv + uPointer * 0.04;
  vec2 warp = vec2(fbm(p * vec2(2.0, 3.0) + t * 0.05), fbm(p * vec2(2.0, 3.0) - t * 0.04 + 3.1));
  p += (warp - 0.5) * 0.12;

  float x = p.x;
  float sway = 0.035 * sin(x * 3.2 + t * 0.35) + 0.02 * sin(x * 6.1 - t * 0.5);
  float center = 0.02 + 1.05 * x - 0.5 * x * x + sway;
  float width = mix(0.17, 0.32, clamp(x, 0.0, 1.0));
  float d = (p.y - center) / width;

  float density = fbm(p * vec2(4.0, 6.0) + vec2(t * 0.08, -t * 0.03));
  float s = clamp(0.5 - d * 0.5 + (density - 0.5) * 0.18 + 0.03 * sin(t * 0.2), 0.0, 1.0);
  float band = exp(-d * d * 1.15);
  float along = smoothstep(1.0, 0.1, x);

  vec3 col = spectrum(s) * band * along * (0.4 + 0.85 * density);
  col = mix(vec3(dot(col, vec3(0.299, 0.587, 0.114))), col, 0.85);

  float aspect = uRes.x / uRes.y;
  float corner = exp(-length(uv * vec2(aspect * 0.55, 1.0)) * 5.0);
  col += vec3(0.95, 0.78, 0.98) * corner * 0.4;

  col += vec3(0.04, 0.035, 0.035);
  col += (hash(gl_FragCoord.xy + fract(t * 7.0) * 917.0) - 0.5) * 0.075;
  gl_FragColor = vec4(col, 1.0);
}
`;

/** Rendered below device resolution: the light is soft, and grain hides the upscale. */
const RENDER_SCALE = 0.75;

export function PrismLight({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas?.getContext("webgl", { antialias: false, premultipliedAlpha: false });
    if (!canvas || !gl) return;

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? sh : null;
    };
    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    const prog = gl.createProgram()!;
    if (!vs || !fs) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    // One triangle covering the viewport.
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(prog, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "uRes");
    const uTime = gl.getUniformLocation(prog, "uTime");
    const uPointer = gl.getUniformLocation(prog, "uPointer");

    const resize = () => {
      const scale = Math.min(window.devicePixelRatio, 2) * RENDER_SCALE;
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * scale));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const draw = (seconds: number) => {
      gl.uniform1f(uTime, seconds);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const reveal = () => {
      canvas.style.opacity = "1";
    };

    // Reduced motion: one still frame, then nothing runs.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gl.uniform2f(uPointer, 0, 0);
      draw(12);
      reveal();
      return () => ro.disconnect();
    }

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointer = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.tx = (e.clientX - r.left) / r.width - 0.5;
      pointer.ty = 0.5 - (e.clientY - r.top) / r.height;
    };
    if (window.matchMedia("(pointer: fine)").matches) {
      window.addEventListener("pointermove", onPointer, { passive: true });
    }

    let raf = 0;
    let visible = true;
    const start = performance.now();
    const frame = (now: number) => {
      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;
      gl.uniform2f(uPointer, pointer.x, pointer.y);
      draw((now - start) / 1000 + 12);
      raf = requestAnimationFrame(frame);
    };
    const play = () => {
      if (!raf && visible && !document.hidden) raf = requestAnimationFrame(frame);
    };
    const pause = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    // Only spend frames while the card is on screen and the tab is visible.
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) play();
      else pause();
    });
    io.observe(canvas);
    const onVisibility = () => (document.hidden ? pause() : play());
    document.addEventListener("visibilitychange", onVisibility);

    draw(12);
    reveal();
    play();

    return () => {
      pause();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={className}
      style={{ opacity: 0, transition: "opacity 0.8s ease" }}
    />
  );
}
