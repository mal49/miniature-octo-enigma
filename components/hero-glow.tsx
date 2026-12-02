"use client";

import { useEffect, useRef } from "react";

const VERT = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

/**
 * A slow ember glow drawn in the hero's four colours (ink, ember, flame,
 * peach) with ordered 4x4 Bayer dithering, like a 1-bit screen. Two warm
 * blobs drift over a smoky field, and the pointer brightens the area under it.
 * The bottom-left stays dark so the white headline keeps its contrast.
 *
 * Each canvas pixel is one dither cell; CSS scales it up with nearest-neighbour
 * sampling, so the pattern stays crisp at any device pixel ratio.
 */
const FRAG = `
precision mediump float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uPointer;
uniform float uHover;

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
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = p * 2.02 + vec2(1.7, 9.2);
    a *= 0.5;
  }
  return v;
}

float bayer2(vec2 a) { a = floor(a); return fract(a.x / 2.0 + a.y * a.y * 0.75); }
float bayer4(vec2 a) { return bayer2(0.5 * a) * 0.25 + bayer2(a); }

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float t = uTime;
  float aspect = uRes.x / uRes.y;
  vec2 p = vec2(uv.x * aspect, uv.y);

  // 0 on a landscape card, 1 on a portrait (phone) card.
  float portrait = smoothstep(1.2, 0.8, aspect);

  vec2 b1 = vec2(0.62 * aspect + 0.22 * aspect * sin(t * 0.21), mix(0.52, 0.76, portrait) + 0.12 * cos(t * 0.17));
  vec2 b2 = vec2(0.85 * aspect + 0.12 * aspect * cos(t * 0.15), mix(0.78, 0.9, portrait) + 0.08 * sin(t * 0.23));
  float spread = mix(1.0, 2.6, portrait);
  float v = 0.6 * exp(-dot(p - b1, p - b1) * 3.5 * spread)
          + 0.4 * exp(-dot(p - b2, p - b2) * 6.0 * spread)
          + 0.2 * fbm(p * 2.0 + t * 0.05);

  vec2 m = vec2((uPointer.x + 0.5) * aspect, uPointer.y + 0.5);
  v += uHover * 0.5 * exp(-dot(p - m, p - m) * 12.0);

  // Keep the headline in ink and ember: the bottom-left corner on a wide card,
  // the whole lower half on a phone, where the copy spans the full width.
  float wide = 0.35 + 0.65 * smoothstep(0.1, 0.75, length((uv - vec2(0.05, 0.0)) * vec2(1.2, 1.0)));
  float tall = 0.2 + 0.8 * smoothstep(0.42, 0.72, uv.y);
  v *= mix(wide, tall, portrait);

  v = clamp(v, 0.0, 0.999) * 3.0;
  float level = floor(v) + step(bayer4(gl_FragCoord.xy), fract(v));

  vec3 ink = vec3(0.035, 0.032, 0.032);
  vec3 ember = vec3(0.165, 0.047, 0.008);
  vec3 flame = vec3(1.0, 0.302, 0.051);
  vec3 peach = vec3(1.0, 0.827, 0.612);
  vec3 col = level < 0.5 ? ink : level < 1.5 ? ember : level < 2.5 ? flame : peach;
  gl_FragColor = vec4(col, 1.0);
}
`;

/** CSS pixels per dither cell. */
const CELL = 3;

export function HeroGlow({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas?.getContext("webgl", { antialias: false });
    if (!canvas || !gl) return;

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? sh : null;
    };
    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;
    const prog = gl.createProgram()!;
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
    const uHover = gl.getUniformLocation(prog, "uHover");

    const resize = () => {
      canvas.width = Math.max(1, Math.round(canvas.clientWidth / CELL));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight / CELL));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const pointer = { x: 0, y: 0, h: 0, tx: 0, ty: 0, th: 0 };
    const draw = (seconds: number) => {
      gl.uniform1f(uTime, seconds);
      gl.uniform2f(uPointer, pointer.x, pointer.y);
      gl.uniform1f(uHover, pointer.h);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const reveal = () => {
      canvas.style.opacity = "1";
    };

    // Reduced motion: one still frame, then nothing runs.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      draw(12);
      reveal();
      return () => ro.disconnect();
    }

    const onPointer = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      const inside = x >= 0 && x <= 1 && y >= 0 && y <= 1;
      pointer.th = inside ? 1 : 0;
      if (inside) {
        pointer.tx = x - 0.5;
        pointer.ty = 0.5 - y;
      }
    };
    if (window.matchMedia("(pointer: fine)").matches) {
      window.addEventListener("pointermove", onPointer, { passive: true });
    }

    let raf = 0;
    let visible = true;
    const start = performance.now();
    const frame = (now: number) => {
      pointer.x += (pointer.tx - pointer.x) * 0.08;
      pointer.y += (pointer.ty - pointer.y) * 0.08;
      pointer.h += (pointer.th - pointer.h) * 0.05;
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
      style={{ opacity: 0, transition: "opacity 0.8s ease", imageRendering: "pixelated" }}
    />
  );
}
