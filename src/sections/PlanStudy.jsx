import { useEffect, useRef, useState } from 'react';
import plan from '../data/plan.json';
import { clamp, useScrollProgress } from '../hooks/index.js';
import Button from '../components/Button.jsx';
import SplitText from '../components/SplitText.jsx';

const steps = ['Walls', 'Openings', 'Dimensions', 'Furniture', 'Notes'];
const notes = ['Morning sun reaches the kitchen first', 'Every room opens onto the courtyard', 'The old olive tree stays where it grew'];
const phase = (v, from, to) => 1 - (1 - clamp((v - from) / (to - from))) ** 3;
/** Progress of item `i` out of `n` when the items of a phase start one after another. */
const turn = (p, i, n) => clamp(p * (n + 1) - i);

/** A path that draws itself. */
const Stroke = ({ d, p, i, n, w }) => (
  <path d={d} pathLength={1} strokeWidth={w} strokeDasharray={1} strokeDashoffset={1 - clamp(p * (n + 2) - i)} />
);
const Label = ({ size, children, halo, ...rest }) => (
  <text textAnchor="middle" stroke="none" style={{ fontSize: size, ...(halo && { paintOrder: 'stroke', stroke: 'var(--paper)', strokeWidth: 5, strokeLinejoin: 'round' }), opacity: rest.opacity }} {...rest}>{children}</text>
);

function PlanDrawing({ v }) {
  const box = useRef(null);
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setNarrow(e.contentRect.width < 560));
    ro.observe(box.current);
    return () => ro.disconnect();
  }, []);

  const grid = phase(v, 0, 0.1);
  const walls = phase(v, 0.02, 0.28);
  const openings = phase(v, 0.28, 0.42);
  const dims = phase(v, 0.42, 0.58);
  const furniture = phase(v, 0.58, 0.8);
  const noted = phase(v, 0.8, 0.97);
  const step = v < 0.28 ? 0 : v < 0.42 ? 1 : v < 0.58 ? 2 : v < 0.8 ? 3 : 4;
  const outer = plan.outerWalls.length;
  const open = plan.windows.length + plan.doors.length;
  const big = narrow ? 22 : 15;
  const small = narrow ? 17 : 12;

  return (
    <div ref={box} className="plan" role="img" aria-label="Floor plan of Casa Alba Residence drawing itself as you scroll">
      <div className="plan-svg">
        <svg viewBox={narrow ? '60 4 900 700' : '4 4 1006 700'} fill="none">
          <g opacity={grid} stroke="var(--hud)" strokeWidth=".8">
            {[...plan.gridX.map((g) => ({ k: g.k, d: `M${g.x} 34V600`, x: g.x, y: 22 })), ...plan.gridY.map((g) => ({ k: g.k, d: `M34 ${g.y}H100`, x: 22, y: g.y }))].map((g) => (
              <g key={g.k}>
                <path d={g.d} strokeDasharray="10 5 2 5" opacity=".55" />
                <circle cx={g.x} cy={g.y} r="12" fill="var(--paper)" />
                <Label x={g.x} y={g.y + 4.5} size={12} fill="var(--hud)">{g.k}</Label>
              </g>
            ))}
          </g>
          <g stroke="var(--ink)" strokeLinecap={walls > 0.02 ? 'square' : 'butt'}>
            {plan.outerWalls.map((d, i) => <Stroke key={d} d={d} p={walls} i={i} n={outer} w={14} />)}
            {plan.innerWalls.map((d, i) => <Stroke key={d} d={d} p={walls} i={i * 0.6 + 3} n={outer} w={7} />)}
            <Stroke d={plan.courtyard} p={walls} i={7} n={outer} w={3} />
            <path d={plan.courtyard} transform="translate(20 14) scale(.96)" opacity={openings} />
            {plan.columns.map((d) => <path key={d} d={d} fill="var(--ink)" stroke="none" opacity={clamp(walls * 3 - 1.6)} />)}
          </g>
          <g stroke="var(--ink)" strokeWidth="1.5" opacity={openings > 0 ? 1 : 0}>
            {[...plan.windows, ...plan.doors].map((d, i) => <Stroke key={d} d={d} p={openings} i={i} n={open} />)}
          </g>
          <g stroke="var(--accent)" strokeWidth="1.2" opacity={dims > 0 ? 1 : 0}>
            {plan.dimensions.map((m, i) => (
              <g key={m.d}>
                <Stroke d={m.d} p={dims} i={i} n={4} />
                <Label halo x={m.x} y={m.y} size={big} fill="var(--accent)" transform={m.r ? `rotate(${m.r} ${m.x} ${m.y})` : undefined} opacity={turn(dims, i, 4)}>{m.t}</Label>
              </g>
            ))}
            {plan.extraDimensions.map((m) => <Label key={m.x} halo x={m.x} y={m.y} size={big} fill="var(--accent)" opacity={turn(dims, 3, 4)}>{m.t}</Label>)}
          </g>
          <path d={plan.paving} stroke="var(--hud)" strokeWidth=".7" opacity={furniture * 0.55} />
          <g stroke="var(--hud)" strokeWidth="1.2" opacity={furniture > 0 ? 1 : 0}>
            <Stroke d={plan.tree} p={furniture} i={0} n={2} w={1.4} />
            {plan.furniture.map((d, i) => <Stroke key={d} d={d} p={furniture} i={i} n={plan.furniture.length} />)}
          </g>
          {plan.rooms.map((r, i) => (
            <g key={r.t + r.x} opacity={turn(furniture, i, plan.rooms.length)}>
              <Label halo x={r.x} y={r.y} size={big} fill="var(--ink)">{r.t}</Label>
              <Label halo x={r.x} y={r.y + (narrow ? 24 : 17)} size={small} fill="var(--hud)">{r.s}</Label>
            </g>
          ))}
          {plan.pins.map((p, i) => {
            const on = turn(noted, i, 3);
            return (
              <g key={p.x} opacity={on} transform={`translate(${p.x} ${p.y}) scale(${0.4 + 0.6 * on})`}>
                <circle r="19" fill="var(--paper)" /><circle r="15" fill="var(--accent)" />
                <Label y={5} size={14} fill="var(--paper)">{i + 1}</Label>
              </g>
            );
          })}
          <g opacity={walls} stroke="var(--ink)" strokeWidth="1.2">
            <path d="M780 690h100M780 685v10M805 687v6M830 685v10M855 687v6M880 685v10" />
            <path d="M780 690h25M830 690h25" strokeWidth="4" />
            <Label x={830} y={678} size={12} fill="var(--hud)">2 m</Label>
            <circle cx="950" cy="680" r="16" /><path d="m950 662-7 24 7-6 7 6z" fill="var(--ink)" />
            <text x="976" y="684" stroke="none" fill="var(--ink)" fontSize="12">N</text>
            <text x="100" y="694" stroke="none" fill="var(--hud)" style={{ fontSize: small }}>Casa Alba Residence, ground floor plan, 1:100</text>
          </g>
        </svg>
      </div>
      <div className="plan-hud t-cap" aria-hidden="true">
        <div className="hud-steps hud-steps--plan">
          {steps.map((s, i) => <span key={s} className={i === step ? 'is-on' : ''}>{`0${i + 1}  ${s}`}</span>)}
        </div>
        <div className="hud-bar hud-bar--plan"><i style={{ transform: `scaleX(${v})` }} /></div>
        <div className="plan-notes">
          {notes.map((n, i) => <span key={n} style={{ opacity: turn(noted, i, 3) }}><b>{i + 1}</b>{n}</span>)}
        </div>
      </div>
    </div>
  );
}

export default function PlanStudy() {
  const track = useRef(null);
  const [v, setV] = useState(0);
  useScrollProgress(track, setV, { smoothing: 7 });

  return (
    <section ref={track} className="stage-track bg-paper" aria-label="Plan study">
      <div className="stage">
        <div className="plan-wrap">
          <div className="plan-text">
            <p className="t-cap c-muted">Plan study</p>
            <SplitText as="h2" className="t-h2 balance" text="Every room starts as a line on a plan." />
            <p className="plan-p pretty">Before materials and light, there is the plan. Scroll to watch Casa Alba Residence drawn the way we draw every project: walls, openings, dimensions, furniture, then the ideas behind it.</p>
            <div className="plan-btn"><Button to="/projects/casa-alba-residence" variant="line">View the project</Button></div>
          </div>
          <PlanDrawing v={v} />
        </div>
      </div>
    </section>
  );
}
