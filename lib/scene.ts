import * as THREE from "three";

/**
 * The three glossy objects in the hero: a speech bubble (chatbot), rising
 * bars (lead scoring) and an envelope (inbox). They stand on a ring, and
 * turning the ring brings one of them to the front.
 */
export type SceneHandle = { setActive: (index: number) => void; destroy: () => void };
type Options = {
  reducedMotion: boolean;
  onReady: () => void;
  /** The visitor dragged another object to the front. */
  onSwipe: (index: number) => void;
  /** The visitor tapped the object at the front. */
  onOpen: () => void;
};

const COUNT = 3;
const STEP = (Math.PI * 2) / COUNT;

function roundedRect(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false);
  s.lineTo(x + w, y + h - r);
  s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false);
  s.lineTo(x + r, y + h);
  s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false);
  s.lineTo(x, y + r);
  s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false);
  return s;
}

function solid(shape: THREE.Shape, depth: number, bevel: number) {
  const g = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelSegments: 8,
    curveSegments: 20,
  });
  g.translate(0, 0, -depth / 2);
  return g;
}

function gloss(color: string, extra: THREE.MeshPhysicalMaterialParameters = {}) {
  return new THREE.MeshPhysicalMaterial({
    color,
    roughness: 0.28,
    metalness: 0.05,
    clearcoat: 1,
    clearcoatRoughness: 0.12,
    ...extra,
  });
}

/** Studio lights that only exist as reflections: white, blue and purple panels. */
function studio(renderer: THREE.WebGLRenderer) {
  const room = new THREE.Scene();
  room.background = new THREE.Color("#05060c");
  const panel = (color: string, power: number, w: number, h: number, p: [number, number, number]) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide }),
    );
    m.position.set(...p);
    m.lookAt(0, 0, 0);
    room.add(m);
  };
  panel("#ffffff", 9, 7, 2.4, [0, 7, 3]);
  panel("#ffffff", 5, 1.6, 6, [-7, 1, 4]);
  panel("#2f5bff", 10, 5, 6, [7, 0, -1]);
  panel("#8a5cff", 9, 6, 5, [-6, -3, -4]);
  panel("#9db2ff", 2.5, 8, 3, [0, -6, 4]);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(room, 0.03).texture;
  pmrem.dispose();
  room.traverse((o) => {
    if (o instanceof THREE.Mesh) {
      o.geometry.dispose();
      (o.material as THREE.Material).dispose();
    }
  });
  return env;
}

type Item = { group: THREE.Group; update: (time: number, active: number, step: number) => void };

function bubble(): Item {
  const group = new THREE.Group();
  const shape = roundedRect(2.5, 1.75, 0.55);
  const body = new THREE.Mesh(solid(shape, 0.42, 0.13), gloss("#2f5bff"));
  const tail = new THREE.Shape();
  tail.moveTo(-0.85, -0.5);
  tail.lineTo(-0.05, -0.75);
  tail.quadraticCurveTo(-0.55, -1.15, -0.98, -1.28);
  tail.quadraticCurveTo(-0.78, -1.0, -0.85, -0.5);
  group.add(body, new THREE.Mesh(solid(tail, 0.34, 0.1), body.material));
  const dotMaterial = gloss("#ffffff");
  const dots = [-0.62, 0, 0.62].map((x) => {
    const d = new THREE.Mesh(new THREE.SphereGeometry(0.19, 32, 24), dotMaterial);
    d.position.set(x, 0, 0.4);
    group.add(d);
    return d;
  });
  return {
    group,
    update(time, active) {
      dots.forEach((d, i) => {
        d.position.y = Math.max(0, Math.sin(time * 4.2 - i * 0.7)) * 0.24 * active;
      });
    },
  };
}

function bars(): Item {
  const group = new THREE.Group();
  const shades = ["#4a3a8f", "#8467f0", "#c3b2ff"];
  const heights = [0.85, 1.45, 2.1];
  const columns = heights.map((h, i) => {
    const g = solid(roundedRect(0.52, h, 0.14), 0.42, 0.1);
    g.translate(0, h / 2 + 0.1, 0);
    const m = new THREE.Mesh(g, gloss(shades[i]));
    m.position.set((i - 1) * 0.92, -1.15, 0);
    group.add(m);
    return m;
  });
  const ball = new THREE.Mesh(new THREE.SphereGeometry(0.25, 40, 28), gloss("#ffffff"));
  group.add(ball);
  return {
    group,
    update(time, active) {
      columns.forEach((c, i) => {
        c.scale.y = 1 - active * 0.16 * (0.5 + 0.5 * Math.sin(time * 1.8 - i * 0.9));
      });
      const top = -1.15 + (heights[2] + 0.2) * columns[2].scale.y;
      ball.position.set(0.92, top + 0.3 + Math.abs(Math.sin(time * 2.4)) * 0.28 * active, 0);
    },
  };
}

function envelope(): Item {
  const group = new THREE.Group();
  const paper = gloss("#eef1ff", { roughness: 0.34 });
  const back = new THREE.Mesh(solid(roundedRect(2.5, 1.7, 0.16), 0.1, 0.07), paper);
  back.position.z = -0.16;

  const pocketShape = new THREE.Shape();
  pocketShape.moveTo(-1.2, 0.72);
  pocketShape.lineTo(0, -0.16);
  pocketShape.lineTo(1.2, 0.72);
  pocketShape.lineTo(1.2, -0.7);
  pocketShape.quadraticCurveTo(1.2, -0.82, 1.08, -0.82);
  pocketShape.lineTo(-1.08, -0.82);
  pocketShape.quadraticCurveTo(-1.2, -0.82, -1.2, -0.7);
  pocketShape.closePath();
  const pocket = new THREE.Mesh(solid(pocketShape, 0.08, 0.06), gloss("#ffffff", { roughness: 0.34 }));
  pocket.position.z = 0.2;

  const letter = new THREE.Group();
  letter.add(new THREE.Mesh(solid(roundedRect(2.05, 1.45, 0.14), 0.03, 0.03), gloss("#2f5bff")));
  const line = gloss("#ffffff");
  [
    [-0.3, 0.42, 1.1],
    [0, 0.14, 1.6],
  ].forEach(([x, y, w]) => {
    const m = new THREE.Mesh(solid(roundedRect(w, 0.1, 0.05), 0.02, 0.01), line);
    m.position.set(x - 0.02, y, 0.06);
    letter.add(m);
  });

  const flapShape = new THREE.Shape();
  flapShape.moveTo(-1.16, 0);
  flapShape.lineTo(1.16, 0);
  flapShape.lineTo(0.12, -0.92);
  flapShape.quadraticCurveTo(0, -1.02, -0.12, -0.92);
  flapShape.closePath();
  const flap = new THREE.Group();
  flap.add(new THREE.Mesh(solid(flapShape, 0.04, 0.05), gloss("#cdd6ff", { roughness: 0.34 })));
  flap.position.set(0, 0.84, 0.1);

  group.add(back, letter, pocket, flap);
  let open = 0;
  return {
    group,
    update(time, active, step) {
      open += (active - open) * (1 - Math.exp(-step * 3.8));
      flap.rotation.x = -open * 2.75;
      flap.position.z = 0.3 - open * 0.42;
      const rise = THREE.MathUtils.smoothstep(open, 0.45, 1);
      letter.position.set(0, rise * (0.78 + Math.sin(time * 1.6) * 0.06), 0.02);
    },
  };
}

export function createScene(canvas: HTMLCanvasElement, options: Options): SceneHandle {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  scene.environment = studio(renderer);
  scene.fog = new THREE.Fog("#0a1030", 12, 24);
  const key = new THREE.DirectionalLight("#ffffff", 1.6);
  key.position.set(-2, 5, 6);
  scene.add(key);

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
  camera.position.set(0, 0.5, 11);
  camera.lookAt(0, 0, 0);

  const world = new THREE.Group();
  scene.add(world);
  const items = [bubble(), bars(), envelope()];
  items.forEach((item) => world.add(item.group));

  // A few small spheres for depth.
  const beads = Array.from({ length: 14 }, (_, i) => {
    const size = 0.05 + ((i * 37) % 10) / 90;
    const m = new THREE.Mesh(
      new THREE.SphereGeometry(size, 20, 14),
      gloss(["#2f5bff", "#8467f0", "#ffffff"][i % 3]),
    );
    m.userData = { a: i * 2.4, r: 3.1 + ((i * 53) % 20) / 9, y: (((i * 71) % 30) / 30 - 0.5) * 3.6, s: 0.05 + (i % 4) * 0.02 };
    world.add(m);
    return m;
  });

  let width = 1;
  let height = 1;
  let spread = 2.6;
  const resize = () => {
    width = Math.max(1, canvas.clientWidth);
    height = Math.max(1, canvas.clientHeight);
    renderer.setPixelRatio(Math.min(devicePixelRatio, width < 700 ? 2 : 1.75));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    spread = Math.min(5.2, Math.tan(Math.PI / 12) * 12 * camera.aspect * 0.78);
  };

  let ring = 0; // Current rotation of the ring, in steps.
  let target = 0;
  let active = 0;
  const look = { x: 0, y: 0, tx: 0, ty: 0 };
  let drag: { x: number; y: number; from: number; moved: boolean; id: number } | null = null;
  let spin = 0;

  const start = performance.now();
  let last = start;
  function draw(now: number) {
    const time = (now - start) / 1000;
    // Ease by elapsed time, so it feels the same at 60 and 120 frames a second.
    const step = Math.min(0.1, Math.max(0, now - last) / 1000);
    last = now;
    const ease = (speed: number) => 1 - Math.exp(-step * speed);
    ring += (target - ring) * (options.reducedMotion ? 1 : ease(4.8));
    look.x += (look.tx - look.x) * ease(3.8);
    look.y += (look.ty - look.y) * ease(3.8);
    spin *= Math.exp(-step * 3.7);

    items.forEach((item, i) => {
      const angle = (i - ring) * STEP;
      const front = (Math.cos(angle) + 1) / 2; // 1 at the front, 0 at the back
      const focus = THREE.MathUtils.smoothstep(front, 0.55, 1);
      const g = item.group;
      g.position.set(
        Math.sin(angle) * spread,
        Math.sin(time * 1.1 + i * 2) * 0.1 + (1 - front) * 0.7 - 0.12,
        Math.cos(angle) * 2.6 - 2.6,
      );
      g.scale.setScalar(0.66 + 0.62 * focus);
      g.rotation.set(
        0.1 + look.y * 0.35 * focus,
        -Math.sin(angle) * 0.7 - 0.38 * focus + Math.sin(time * 0.7 + i) * 0.22 + look.x * 0.6 * focus + spin * focus,
        Math.sin(time * 0.6 + i * 1.7) * 0.05,
      );
      item.update(time, focus, step);
    });
    beads.forEach((b) => {
      const { a, r, y, s } = b.userData as { a: number; r: number; y: number; s: number };
      const angle = a + time * s - ring * 0.5;
      b.position.set(Math.sin(angle) * r * (spread / 3.2), y + Math.sin(time * 0.5 + a) * 0.2, Math.cos(angle) * r - 3.4);
    });
    world.rotation.y = look.x * 0.08;
    renderer.render(scene, camera);
  }

  let frame = 0;
  let visible = true;
  const loop = (now: number) => {
    draw(now);
    frame = requestAnimationFrame(loop);
  };
  const sync = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    if (options.reducedMotion) {
      // Settle the eased values, then hold still.
      for (let i = 0; i < 60; i++) items[2].update(0, active === 2 ? 1 : 0, 0.1);
      draw(start);
    } else if (visible && !document.hidden) frame = requestAnimationFrame(loop);
  };

  const onMove = (e: PointerEvent) => {
    const box = canvas.getBoundingClientRect();
    look.tx = THREE.MathUtils.clamp(((e.clientX - box.left) / width) * 2 - 1, -1, 1);
    look.ty = THREE.MathUtils.clamp(((e.clientY - box.top) / height) * 2 - 1, -1, 1);
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x;
    if (Math.hypot(dx, e.clientY - drag.y) > 7) drag.moved = true;
    target = drag.from - dx / Math.min(width, 620) / 0.55;
  };
  const onDown = (e: PointerEvent) => {
    drag = { x: e.clientX, y: e.clientY, from: target, moved: false, id: e.pointerId };
    canvas.setPointerCapture(e.pointerId);
  };
  const settle = (index: number) => {
    target = index;
    active = ((index % COUNT) + COUNT) % COUNT;
    options.onSwipe(active);
    if (options.reducedMotion) sync();
  };
  const onUp = (e: PointerEvent) => {
    if (!drag || e.pointerId !== drag.id) return;
    const d = drag;
    drag = null;
    if (d.moved) {
      const dx = e.clientX - d.x;
      const nudge = Math.abs(dx) > 36 ? -Math.sign(dx) * 0.34 : 0;
      const next = Math.round(target + nudge);
      spin += THREE.MathUtils.clamp(dx / 160, -1.2, 1.2);
      settle(next);
      return;
    }
    const x = ((e.clientX - canvas.getBoundingClientRect().left) / width) * 2 - 1;
    const edge = Math.min(0.42, 1.25 / (Math.tan(Math.PI / 12) * 11 * camera.aspect));
    if (x < -edge) settle(Math.round(target) - 1);
    else if (x > edge) settle(Math.round(target) + 1);
    else options.onOpen();
  };
  const onCancel = () => {
    if (!drag) return;
    drag = null;
    target = Math.round(target);
  };
  const onLeave = () => {
    look.tx = 0;
    look.ty = 0;
  };

  const sizes = new ResizeObserver(() => {
    resize();
    if (options.reducedMotion || !frame) draw(performance.now());
  });
  const views = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });

  resize();
  sizes.observe(canvas);
  views.observe(canvas);
  document.addEventListener("visibilitychange", sync);
  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerdown", onDown);
  canvas.addEventListener("pointerup", onUp);
  canvas.addEventListener("pointercancel", onCancel);
  canvas.addEventListener("pointerleave", onLeave);
  draw(performance.now());
  options.onReady();

  return {
    setActive(index) {
      if (index === active) return;
      // Take the short way round.
      let delta = (index - active) % COUNT;
      if (delta > COUNT / 2) delta -= COUNT;
      if (delta < -COUNT / 2) delta += COUNT;
      active = index;
      target = Math.round(target) + delta;
      if (options.reducedMotion) sync();
    },
    destroy() {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      views.disconnect();
      document.removeEventListener("visibilitychange", sync);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onCancel);
      canvas.removeEventListener("pointerleave", onLeave);
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh) {
          o.geometry.dispose();
          (o.material as THREE.Material).dispose();
        }
      });
      scene.environment?.dispose();
      renderer.dispose();
    },
  };
}
