import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { clamp, prefersReducedMotion } from '../hooks/index.js';
import { createProgram, loadImage } from './gl.js';
import { src } from './Img.jsx';
import Reveal from './Reveal.jsx';

const W = 280;
const H = 350;
const vertex = 'attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}';
// Bends the picture and splits its colours slightly in the direction the cursor is moving.
const fragment = `precision mediump float;varying vec2 v;uniform sampler2D uImg;uniform vec2 uVel,uFit;uniform float uTime;
vec2 fit(vec2 p){return (p-.5)*uFit+.5;}
void main(){
  float s=min(length(uVel),1.);vec2 p=v;
  p.x+=sin(p.y*11.+uTime*5.)*.014*s;p.y+=sin(p.x*9.+uTime*4.)*.01*s;
  vec2 o=uVel*.018;
  gl_FragColor=vec4(texture2D(uImg,fit(p+o)).r,texture2D(uImg,fit(p)).g,texture2D(uImg,fit(p-o)).b,1.);
}`;

function CursorImage({ image, row }) {
  const box = useRef(null);
  const canvas = useRef(null);
  const [on, setOn] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = row.current;
    if (!el || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;
    const still = prefersReducedMotion();
    let raf = 0;
    let last = 0;
    let gl = null;
    let alive = true;
    let active = false;
    let quiet = 0;
    const s = { x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0 };

    const frame = (now) => {
      const dt = Math.min(0.032, (now - last) / 1000);
      last = now;
      // Spring towards the cursor (stiffness 260, damping 32)
      for (let i = 0; i < 4; i += 1) {
        const h = dt / 4;
        s.vx += (260 * (s.tx - s.x) - 32 * s.vx) * h;
        s.vy += (260 * (s.ty - s.y) - 32 * s.vy) * h;
        s.x += s.vx * h;
        s.y += s.vy * h;
      }
      if (box.current) box.current.style.transform = `translate3d(${s.x}px,${s.y}px,0)`;
      if (gl) {
        gl.gl.uniform2f(gl.loc('uVel'), clamp(s.vx / 2200, -1, 1), clamp(-s.vy / 2200, -1, 1));
        gl.gl.uniform1f(gl.loc('uTime'), now / 1000);
        gl.draw();
      }
      quiet = Math.abs(s.vx) + Math.abs(s.vy) < 4 ? quiet + 1 : 0;
      raf = active || quiet < 40 ? requestAnimationFrame(frame) : 0;
    };
    const setupGl = async () => {
      if (gl || still || window.innerWidth < 1024) return;
      const img = await loadImage(src(image, true)).catch(() => null);
      if (!img || !alive || gl || !canvas.current) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.current.width = W * ratio;
      canvas.current.height = H * ratio;
      gl = createProgram(canvas.current, vertex, fragment);
      if (!gl) return;
      gl.gl.viewport(0, 0, canvas.current.width, canvas.current.height);
      gl.bind(0, gl.texture(0, img));
      const frameRatio = W / H;
      const imageRatio = img.naturalWidth / img.naturalHeight;
      gl.gl.uniform2f(gl.loc('uFit'), Math.min(1, frameRatio / imageRatio), Math.min(1, imageRatio / frameRatio));
      gl.draw();
      setReady(true);
    };
    const move = (e) => {
      const r = el.getBoundingClientRect();
      s.tx = e.clientX - r.left + 24;
      s.ty = e.clientY - r.top;
      if (!active) {
        active = true;
        s.x = s.tx; s.y = s.ty; s.vx = 0; s.vy = 0;
        setOn(true);
        setupGl();
        if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
      }
      if (still) { s.x = s.tx; s.y = s.ty; }
    };
    const leave = () => { if (active) { active = false; setOn(false); } };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    window.addEventListener('scroll', leave, { passive: true });
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      gl?.dispose();
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
      window.removeEventListener('scroll', leave);
    };
  }, [image, row]);

  return (
    <div ref={box} style={{ position: 'absolute', left: 0, top: 0 }} aria-hidden="true">
      <div className={`cursor-img ${on ? 'is-on' : ''}`}>
        <img src={src(image, true)} alt="" loading="lazy" />
        <canvas ref={canvas} style={{ opacity: ready ? 1 : 0 }} />
      </div>
    </div>
  );
}

export default function IndexRow({ project: p, duration }) {
  const row = useRef(null);
  return (
    <Reveal y={28} duration={duration}>
      <Link ref={row} to={`/projects/${p.slug}`} className="irow">
        <span className="irow-index">{p.index}</span>
        <span className="irow-name"><i className="irow-dot" /><h3 className="t-name">{p.name}</h3></span>
        <span className="irow-meta"><span>{p.location}</span><span>{p.year}</span><span>{p.typology}</span><span>{p.area}</span></span>
        <CursorImage image={`${p.slug}-cover`} row={row} />
      </Link>
    </Reveal>
  );
}
