import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../hooks/index.js';
import { createProgram, loadImage } from '../components/gl.js';
import Img, { src } from '../components/Img.jsx';

const vertex = 'attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}';
// One picture dissolves into the next through soft cloud-shaped noise.
const fragment = `precision mediump float;varying vec2 v;uniform sampler2D uA,uB;uniform float uP,uAspect;
vec2 fit(vec2 p){vec2 s=uAspect<1.?vec2(uAspect,1.):vec2(1.,1./uAspect);return (p-.5)*s+.5;}
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*45758.55);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){
  vec2 q=v*vec2(uAspect,1.)*3.;
  float c=.55*n(q)+.3*n(q*2.1+4.)+.15*n(q*4.3+9.);
  float m=smoothstep(-.12,.12,uP*1.24-.12-c*1.1+.05);
  float push=.06*sin(3.14159*uP)*(c-.5);
  gl_FragColor=mix(texture2D(uA,fit(v+push)),texture2D(uB,fit(v-push)),uP<=0.?0.:uP>=1.?1.:m);
}`;
const inOut = (t) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2);

export default function ProcessVisual({ active, stages }) {
  const canvas = useRef(null);
  const state = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px) and (hover: hover)').matches;
    if (!desktop || prefersReducedMotion()) return undefined;
    let alive = true;
    let ro;
    let io;
    const start = () => Promise.all(stages.map((s) => loadImage(src(s.image, true)))).then((images) => {
      if (!alive) return;
      const program = createProgram(canvas.current, vertex, fragment);
      if (!program) return;
      const { gl, loc } = program;
      const textures = images.map((img) => program.texture(0, img));
      gl.uniform1i(loc('uA'), 0);
      gl.uniform1i(loc('uB'), 1);
      const s = { program, from: 0, to: 0, p: 1, raf: 0 };
      s.draw = () => {
        program.bind(0, textures[s.from]);
        program.bind(1, textures[s.to]);
        gl.uniform1f(loc('uP'), s.p);
        program.draw();
      };
      s.go = (index, instant) => {
        if (index === s.to && !instant) return;
        cancelAnimationFrame(s.raf);
        s.from = instant ? index : s.p > 0.5 ? s.to : s.from;
        s.to = index;
        if (instant) { s.p = 1; s.draw(); return; }
        const began = performance.now();
        const frame = (now) => {
          const t = Math.min(1, (now - began) / 1100);
          s.p = inOut(t);
          s.draw();
          if (t < 1) s.raf = requestAnimationFrame(frame);
        };
        s.p = 0;
        s.raf = requestAnimationFrame(frame);
      };
      ro = new ResizeObserver(() => {
        const el = canvas.current;
        if (!el) return;
        const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
        el.width = el.clientWidth * ratio;
        el.height = el.clientHeight * ratio;
        gl.viewport(0, 0, el.width, el.height);
        gl.uniform1f(loc('uAspect'), el.width / el.height);
        s.draw();
      });
      ro.observe(canvas.current);
      state.current = s;
      s.go(activeRef.current, true);
      setReady(true);
    }).catch(() => {});
    // Wait until the section is close before loading five textures.
    io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); start(); } }, { rootMargin: '800px' });
    io.observe(canvas.current);
    return () => {
      alive = false;
      io?.disconnect();
      ro?.disconnect();
      cancelAnimationFrame(state.current?.raf);
      state.current?.program.dispose();
      state.current = null;
    };
  }, [stages]);

  const activeRef = useRef(active);
  activeRef.current = active;
  useEffect(() => { state.current?.go(active); }, [active]);

  return (
    <div className="process-visual">
      {stages.map((s, i) => (
        <Img key={s.image} name={s.image} alt={i === active ? s.alt : ''} sizes="(min-width: 1200px) 40vw, 100vw" className={i === active ? 'is-on' : ''} />
      ))}
      <canvas ref={canvas} aria-hidden="true" style={{ opacity: ready ? 1 : 0 }} />
      <div className="process-caption t-cap">
        <span className="c-dmut">Stage 0{active + 1}</span>
        <span>{stages[active].caption}</span>
      </div>
    </div>
  );
}
