import { useEffect, useRef, useState } from 'react';
import { clamp, useScrollProgress } from '../hooks/index.js';
import { createProgram } from '../components/gl.js';
import SplitText from '../components/SplitText.jsx';
import { fragment, vertex } from './houseShader.js';

const steps = ['Sketch', 'Model', 'Materials', 'Light'];
const ramp = (from, to, v) => { const t = clamp((v - from) / (to - from)); return t * t * (3 - 2 * t); };

export default function LightStudy() {
  const track = useRef(null);
  const canvas = useRef(null);
  const bar = useRef(null);
  const scene = useRef(null);
  const progress = useRef(0);
  const [step, setStep] = useState(0);

  const draw = (v) => {
    progress.current = v;
    if (bar.current) bar.current.style.transform = `scaleX(${v})`;
    setStep(v < 0.24 ? 0 : v < 0.44 ? 1 : v < 0.64 ? 2 : 3);
    const s = scene.current;
    if (!s) return;
    const { gl, loc } = s.program;
    const aspect = s.w / s.h;
    const narrow = aspect < 1.1;
    const set = (name, value) => gl.uniform1f(loc(name), value);
    gl.uniform2f(loc('uRes'), canvas.current.width, canvas.current.height);
    set('uSketch', ramp(0, 0.22, v));
    set('uSolid', ramp(0.24, 0.42, v));
    set('uMat', ramp(0.44, 0.62, v));
    set('uSun', ramp(0.62, 1, v));
    set('uGlow', ramp(0.84, 1, v));
    set('uCam', ramp(0, 1, v));
    set('uShift', narrow ? 0 : 0.4);
    set('uShiftY', narrow ? 0.42 : 0);
    set('uZoom', narrow ? 0.95 * Math.min(0.95, aspect * 1.1) : 0.95);
    s.program.draw();
  };

  useEffect(() => {
    const el = canvas.current;
    const program = createProgram(el, vertex, fragment, { powerPreference: 'high-performance' });
    if (!program) return undefined;
    scene.current = { program, w: 1, h: 1 };
    const resize = () => {
      const w = el.clientWidth || 1;
      const h = el.clientHeight || 1;
      let ratio = Math.min(window.devicePixelRatio || 1, 1.25);
      if (w < 810) ratio = Math.min(ratio, 0.85);
      ratio = Math.min(ratio, Math.sqrt(1.7e6 / (w * h)));
      el.width = Math.round(w * ratio);
      el.height = Math.round(h * ratio);
      program.gl.viewport(0, 0, el.width, el.height);
      Object.assign(scene.current, { w, h });
      draw(progress.current);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    return () => {
      ro.disconnect();
      program.dispose();
      scene.current = null;
    };
  }, []);

  useScrollProgress(track, draw, { smoothing: 6 });

  return (
    <section ref={track} className="stage-track bg-sand" aria-label="Light study">
      <div className="stage">
        <canvas ref={canvas} className="light-canvas" role="img" aria-label="A modern house drawn as a pencil sketch that becomes a 3D model, takes on timber, glass and water, and catches the evening light as you scroll" />
        <div className="wrap light-text">
          <p className="t-cap c-muted">Light study</p>
          <SplitText as="h2" className="t-h2 balance" text="From the first sketch to evening light." />
          <p className="light-p pretty">Every house starts as a pencil sketch. Scroll to watch it become a model, take on timber, glass and water, then catch the evening sun.</p>
        </div>
        <div className="light-hud t-cap" aria-hidden="true">
          <div className="hud-steps">
            {steps.map((s, i) => <span key={s} className={i === step ? 'is-on' : ''}>{`0${i + 1}  ${s}`}</span>)}
          </div>
          <div className="hud-bar"><i ref={bar} /></div>
        </div>
      </div>
    </section>
  );
}
