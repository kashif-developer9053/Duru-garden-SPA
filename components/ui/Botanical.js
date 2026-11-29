"use client";

import { motion } from "framer-motion";

/* Procedurally generated botanical line drawings.
   Geometry is deterministic so server and client render identically. */

const r = (n) => Math.round(n * 10) / 10;

function bezier(p0, p1, p2, t) {
  const x = (1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t ** 2 * p2[0];
  const y = (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t ** 2 * p2[1];
  const dx = 2 * (1 - t) * (p1[0] - p0[0]) + 2 * t * (p2[0] - p1[0]);
  const dy = 2 * (1 - t) * (p1[1] - p0[1]) + 2 * t * (p2[1] - p1[1]);
  const len = Math.hypot(dx, dy) || 1;
  return { x, y, tx: dx / len, ty: dy / len };
}

function leaf(x, y, angle, length, width) {
  const dx = Math.cos(angle);
  const dy = Math.sin(angle);
  const nx = -dy;
  const ny = dx;
  const tipX = x + dx * length;
  const tipY = y + dy * length;
  const mx = x + dx * length * 0.45;
  const my = y + dy * length * 0.45;
  return `M${r(x)},${r(y)} Q${r(mx + nx * width)},${r(my + ny * width)} ${r(tipX)},${r(tipY)} Q${r(
    mx - nx * width
  )},${r(my - ny * width)} ${r(x)},${r(y)}`;
}

function buildFern() {
  const p0 = [60, 400];
  const p1 = [40, 180];
  const p2 = [110, 12];
  const paths = [`M${p0[0]},${p0[1]} Q${p1[0]},${p1[1]} ${p2[0]},${p2[1]}`];
  const pairs = 17;
  for (let i = 1; i <= pairs; i++) {
    const t = 0.08 + (i / pairs) * 0.88;
    const { x, y, tx, ty } = bezier(p0, p1, p2, t);
    const base = Math.atan2(ty, tx);
    const len = 74 * (1 - t * 0.78);
    const w = len * 0.2;
    paths.push(leaf(x, y, base - 1.05, len, w));
    paths.push(leaf(x, y, base + 1.05, len * 0.92, w));
  }
  return paths;
}

function buildBranch() {
  const p0 = [20, 380];
  const p1 = [150, 260];
  const p2 = [120, 20];
  const paths = [`M${p0[0]},${p0[1]} Q${p1[0]},${p1[1]} ${p2[0]},${p2[1]}`];
  const count = 11;
  for (let i = 0; i < count; i++) {
    const t = 0.1 + (i / count) * 0.86;
    const { x, y, tx, ty } = bezier(p0, p1, p2, t);
    const base = Math.atan2(ty, tx);
    const side = i % 2 === 0 ? -1 : 1;
    const len = 46 * (1 - t * 0.35);
    paths.push(leaf(x, y, base + side * 0.85, len, len * 0.42));
  }
  return paths;
}

function buildSprig() {
  const paths = [];
  const stems = [
    [[100, 300], [96, 170], [70, 40]],
    [[100, 300], [120, 190], [160, 90]],
    [[100, 300], [80, 220], [36, 140]],
  ];
  stems.forEach(([a, b, c], s) => {
    paths.push(`M${a[0]},${a[1]} Q${b[0]},${b[1]} ${c[0]},${c[1]}`);
    for (let i = 0; i < 6; i++) {
      const t = 0.3 + i * 0.12;
      const { x, y, tx, ty } = bezier(a, b, c, t);
      const base = Math.atan2(ty, tx);
      const side = (i + s) % 2 === 0 ? -1 : 1;
      paths.push(leaf(x, y, base + side * 0.7, 24 - i * 2, 7));
    }
  });
  return paths;
}

const SHAPES = {
  fern: { viewBox: "0 0 170 410", paths: buildFern() },
  branch: { viewBox: "0 0 200 400", paths: buildBranch() },
  sprig: { viewBox: "0 0 200 310", paths: buildSprig() },
};

/**
 * Animated line artwork. Strokes draw on when scrolled into view.
 */
export default function Botanical({ variant = "fern", className = "", strokeWidth = 0.8, duration = 2.6, delay = 0 }) {
  const shape = SHAPES[variant];
  return (
    <motion.svg
      viewBox={shape.viewBox}
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
    >
      {shape.paths.map((d, i) => (
        <motion.path
          key={i}
          d={d}
          vectorEffect="non-scaling-stroke"
          variants={{
            hidden: { pathLength: 0, opacity: 0 },
            show: {
              pathLength: 1,
              opacity: 1,
              transition: {
                pathLength: { duration: i === 0 ? duration : duration * 0.5, delay: delay + (i === 0 ? 0 : 0.4 + i * 0.05), ease: [0.65, 0, 0.35, 1] },
                opacity: { duration: 0.2, delay: delay + (i === 0 ? 0 : 0.4 + i * 0.05) },
              },
            },
          }}
        />
      ))}
    </motion.svg>
  );
}
