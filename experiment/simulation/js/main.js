(function () {
  "use strict";

  // =========================================================================
  // 1. SUPERCONDUCTOR MATERIAL PARAMETERS
  // =========================================================================
  const MATERIALS = {
    ybco: {
      name: "YBCO",
      fullName: "YBCO (YBa2Cu3O7-δ) — Type-II High-Tc",
      type: 2,
      tc: 92.0,
      bc0: 0.025, // Bc1(0) in Tesla
      bc2_0: 120.0, // Bc2(0) in Tesla
      lambda0Nm: 150,
      r300: 1.8, // Ohm at 300 K
      rRes: 0.35, // Normal extrapolated residual if non-SC
      color: 0x334155,
      roughness: 0.55
    },
    pb: {
      name: "Lead (Pb)",
      fullName: "Lead (Pb) — Type-I Elemental",
      type: 1,
      tc: 7.19,
      bc0: 0.080,
      bc2_0: 0.080,
      lambda0Nm: 39,
      r300: 1.1,
      rRes: 0.05,
      color: 0x94a3b8,
      roughness: 0.25
    },
    hg: {
      name: "Mercury (Hg)",
      fullName: "Mercury (Hg) — Type-I Classic",
      type: 1,
      tc: 4.15,
      bc0: 0.041,
      bc2_0: 0.041,
      lambda0Nm: 42,
      r300: 1.4,
      rRes: 0.04,
      color: 0xcbd5e1,
      roughness: 0.12
    },
    nb: {
      name: "Niobium (Nb)",
      fullName: "Niobium (Nb) — Type-II Elemental",
      type: 2,
      tc: 9.25,
      bc0: 0.170,
      bc2_0: 0.400,
      lambda0Nm: 47,
      r300: 1.25,
      rRes: 0.06,
      color: 0x64748b,
      roughness: 0.28
    },
    mgb2: {
      name: "MgB2",
      fullName: "Magnesium Diboride (MgB2) — Type-II",
      type: 2,
      tc: 39.0,
      bc0: 0.030,
      bc2_0: 16.0,
      lambda0Nm: 140,
      r300: 1.35,
      rRes: 0.12,
      color: 0x475569,
      roughness: 0.45
    }
  };

  const state = {
    matKey: "ybco",
    coolMode: "fc", // "fc" | "zfc" | "perfect"
    tempK: 77.0,
    bAppT: 0.006,
    activePlot: "rt", // "rt" | "bt" | "mh"
    observations: [],
    magnetY: 1.65
  };

  // =========================================================================
  // 2. PHYSICS ENGINE
  // =========================================================================
  function criticalFieldAtT(b0, t, tc) {
    if (t >= tc) return 0;
    const ratio = t / tc;
    return b0 * (1 - ratio * ratio);
  }

  function normalResistance(mat, t) {
    // Smooth Bloch-Gruneisen-like drop + residual R_res
    const phonon = (mat.r300 - mat.rRes) * Math.pow(t / 300, 1.35);
    return mat.rRes + phonon;
  }

  function computePhysics() {
    const mat = MATERIALS[state.matKey];
    const t = state.tempK;
    const bApp = state.bAppT;
    const bc1T = criticalFieldAtT(mat.bc0, t, mat.tc);
    const bc2T = mat.type === 2 ? criticalFieldAtT(mat.bc2_0, t, mat.tc) : bc1T;

    let phase = "NORMAL"; // "MEISSNER" | "MIXED" | "NORMAL" | "PERFECT_TRAPPED"
    let resistanceOhm = normalResistance(mat, t);
    let bIntT = bApp;
    let chi = 0.0;
    let lambdaNm = Infinity;
    let levitationMm = 0.0;

    if (t < mat.tc) {
      const denom = Math.sqrt(Math.max(1e-6, 1 - Math.pow(t / mat.tc, 4)));
      lambdaNm = mat.lambda0Nm / denom;

      if (mat.type === 1) {
        if (bApp < bc1T) {
          resistanceOhm = 0.0;
          if (state.coolMode === "perfect") {
            // Hypothetical perfect conductor cooled in field traps initial flux
            phase = "PERFECT_TRAPPED";
            bIntT = bApp;
            chi = 0.0;
            levitationMm = 0.0;
          } else {
            phase = "MEISSNER";
            bIntT = 0.0;
            chi = -1.0;
            levitationMm = 14.5 * Math.min(1.3, 0.5 + bApp * 12);
          }
        }
      } else {
        if (bApp < bc1T) {
          resistanceOhm = 0.0;
          if (state.coolMode === "perfect") {
            phase = "PERFECT_TRAPPED";
            bIntT = bApp;
            chi = 0.0;
            levitationMm = 0.0;
          } else {
            phase = "MEISSNER";
            bIntT = 0.0;
            chi = -1.0;
            levitationMm = 15.0 * Math.min(1.4, 0.55 + bApp * 12);
          }
        } else if (bApp < bc2T) {
          resistanceOhm = 0.0;
          if (state.coolMode === "perfect") {
            phase = "PERFECT_TRAPPED";
            bIntT = bApp;
            chi = 0.0;
            levitationMm = 0.0;
          } else {
            phase = "MIXED";
            const frac = (bApp - bc1T) / Math.max(1e-6, bc2T - bc1T);
            bIntT = bApp * Math.pow(frac, 0.75);
            chi = bApp > 0 ? -(bApp - bIntT) / bApp : -1.0;
            levitationMm = Math.max(3.5, 16.0 * (1 - 0.65 * frac));
          }
        }
      }
    }

    return { mat, bc1T, bc2T, phase, resistanceOhm, bIntT, chi, lambdaNm, levitationMm };
  }

  // =========================================================================
  // 3. THREE.JS 3D CRYOSTAT & LEVITATION SCENE
  // =========================================================================
  const container = document.getElementById("webgl-container");
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0b1220);
  scene.fog = new THREE.FogExp2(0x0b1220, 0.025);

  const camera = new THREE.PerspectiveCamera(
    44,
    container.clientWidth / Math.max(1, container.clientHeight),
    0.1,
    100
  );
  camera.position.set(4.2, 3.3, 5.8);

  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.shadowMap.enabled = true;
  container.appendChild(renderer.domElement);

  const controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;
  controls.target.set(0, 1.05, 0);
  controls.minDistance = 2.2;
  controls.maxDistance = 14;
  controls.maxPolarAngle = Math.PI * 0.49;

  // Lighting
  scene.add(new THREE.AmbientLight(0xdbeafe, 0.75));
  const keyLight = new THREE.DirectionalLight(0xffffff, 1.15);
  keyLight.position.set(5, 8, 5);
  keyLight.castShadow = true;
  scene.add(keyLight);
  const coldGlow = new THREE.PointLight(0x38bdf8, 0.7, 8);
  coldGlow.position.set(0, 1.2, 0);
  scene.add(coldGlow);

  // Optical Lab Bench Floor
  const bench = new THREE.Mesh(
    new THREE.BoxGeometry(10, 0.25, 7),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.4 })
  );
  bench.position.y = -0.125;
  bench.receiveShadow = true;
  scene.add(bench);
  scene.add(new THREE.GridHelper(10, 20, 0x334155, 0x263244));

  // Cryostat Dewar Bowl & Copper Cold Finger Pedestal
  const dewarOuter = new THREE.Mesh(
    new THREE.CylinderGeometry(1.75, 1.6, 0.65, 40, 1, true),
    new THREE.MeshPhysicalMaterial({
      color: 0xbae6fd,
      transparent: true,
      opacity: 0.24,
      roughness: 0.1,
      side: THREE.DoubleSide
    })
  );
  dewarOuter.position.y = 0.33;
  scene.add(dewarOuter);

  const dewarBase = new THREE.Mesh(
    new THREE.CylinderGeometry(1.6, 1.65, 0.12, 40),
    new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.7, roughness: 0.3 })
  );
  dewarBase.position.y = 0.06;
  scene.add(dewarBase);

  const cryoLiquidMat = new THREE.MeshPhysicalMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.30,
    roughness: 0.08
  });
  const cryoLiquid = new THREE.Mesh(new THREE.CylinderGeometry(1.52, 1.48, 0.42, 36), cryoLiquidMat);
  cryoLiquid.position.y = 0.32;
  scene.add(cryoLiquid);

  // Copper Cold Stage Pedestal
  const coldStage = new THREE.Mesh(
    new THREE.CylinderGeometry(1.02, 1.08, 0.45, 36),
    new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.82, roughness: 0.25 })
  );
  coldStage.position.y = 0.35;
  scene.add(coldStage);

  // Superconducting Specimen Disc (y = 0.66)
  const scMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.45, roughness: 0.4 });
  const scDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.18, 40), scMat);
  scDisc.position.y = 0.66;
  scDisc.castShadow = true;
  scene.add(scDisc);

  // Glowing Persistent Screening Current Ring around Disc
  const ringMat = new THREE.MeshBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0.85 });
  const screeningRing = new THREE.Mesh(new THREE.TorusGeometry(0.88, 0.025, 12, 48), ringMat);
  screeningRing.rotation.x = Math.PI / 2;
  screeningRing.position.y = 0.66;
  scene.add(screeningRing);

  // NdFeB Permanent Magnet (North Top Red, South Bottom Blue)
  const magnetGroup = new THREE.Group();
  magnetGroup.position.set(0, 1.65, 0);
  scene.add(magnetGroup);

  const magNorth = new THREE.Mesh(
    new THREE.CylinderGeometry(0.42, 0.42, 0.14, 32),
    new THREE.MeshStandardMaterial({ color: 0xef4444, metalness: 0.45, roughness: 0.3 })
  );
  magNorth.position.y = 0.07;
  magnetGroup.add(magNorth);

  const magSouth = new THREE.Mesh(
    new THREE.CylinderGeometry(0.42, 0.42, 0.14, 32),
    new THREE.MeshStandardMaterial({ color: 0x2563eb, metalness: 0.45, roughness: 0.3 })
  );
  magSouth.position.y = -0.07;
  magnetGroup.add(magSouth);

  // Abrikosov Vortex Flux Tubes (shown in Type-II Mixed State)
  const vortexGroup = new THREE.Group();
  scene.add(vortexGroup);
  const vortexMat = new THREE.MeshBasicMaterial({ color: 0xf472b6, transparent: true, opacity: 0.82 });
  const vortexCoords = [
    [0, 0],
    [0.32, 0],
    [-0.32, 0],
    [0.16, 0.28],
    [-0.16, 0.28],
    [0.16, -0.28],
    [-0.16, -0.28]
  ];
  vortexCoords.forEach(([vx, vz]) => {
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.95, 12), vortexMat);
    tube.position.set(vx, 0.82, vz);
    vortexGroup.add(tube);
  });
  vortexGroup.visible = false;

  // Dynamic 3D Magnetic Field Lines
  const FIELD_ANGLES = [0, Math.PI / 3, (2 * Math.PI) / 3, Math.PI, (4 * Math.PI) / 3, (5 * Math.PI) / 3];
  const FIELD_RADII = [0.24, 0.52];
  const fieldLines = [];
  const fieldMat = new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.85 });

  FIELD_ANGLES.forEach((ang) => {
    FIELD_RADII.forEach((rBase) => {
      const pts = new Float32Array(28 * 3);
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(pts, 3));
      const line = new THREE.Line(geo, fieldMat);
      scene.add(line);
      fieldLines.push({ line, geo, pts, ang, rBase });
    });
  });

  function updateFieldLines(phys, magY) {
    const expel = phys.phase === "MEISSNER" ? 1.0 : phys.phase === "MIXED" ? 0.55 : 0.0;
    fieldMat.opacity = Math.min(0.95, 0.25 + state.bAppT * 2.2);

    fieldLines.forEach(({ geo, pts, ang, rBase }) => {
      const cosA = Math.cos(ang);
      const sinA = Math.sin(ang);
      for (let i = 0; i < 28; i++) {
        const t = i / 27;
        const y = 2.65 - t * 2.55; // from above magnet down through disc
        let r = rBase * (1 + 0.45 * Math.sin(t * Math.PI));

        // Bow outward around disc (y around 0.66) when Meissner expulsion is active
        if (expel > 0) {
          const distY = Math.abs(y - 0.66);
          if (distY < 0.72) {
            const push = expel * Math.cos((distY / 0.72) * (Math.PI / 2));
            r = Math.max(r, 0.96 * push + rBase * (1 - push));
          }
        }
        // Subtle pinch at magnet height
        const distMag = Math.abs(y - magY);
        if (distMag < 0.35) {
          r *= 0.75 + 0.25 * (distMag / 0.35);
        }

        pts[i * 3] = cosA * r;
        pts[i * 3 + 1] = y;
        pts[i * 3 + 2] = sinA * r;
      }
      geo.attributes.position.needsUpdate = true;
    });
  }

  // Cryogenic Vapor Particles
  const VAPOR_N = 120;
  const vaporPos = new Float32Array(VAPOR_N * 3);
  for (let i = 0; i < VAPOR_N; i++) {
    vaporPos[i * 3] = (Math.random() - 0.5) * 2.8;
    vaporPos[i * 3 + 1] = 0.2 + Math.random() * 1.6;
    vaporPos[i * 3 + 2] = (Math.random() - 0.5) * 2.8;
  }
  const vaporGeo = new THREE.BufferGeometry();
  vaporGeo.setAttribute("position", new THREE.BufferAttribute(vaporPos, 3));
  const vaporPoints = new THREE.Points(
    vaporGeo,
    new THREE.PointsMaterial({ color: 0xe0f2fe, size: 0.055, transparent: true, opacity: 0.42 })
  );
  scene.add(vaporPoints);

  // =========================================================================
  // 4. PLOTS (R-T, B-T Phase, M-H)
  // =========================================================================
  const plotCanvas = document.getElementById("plot-canvas");
  const plotCtx = plotCanvas.getContext("2d");

  function drawPlots(phys) {
    const w = plotCanvas.width;
    const h = plotCanvas.height;
    const padL = 44, padR = 14, padT = 16, padB = 26;
    const pw = w - padL - padR;
    const ph = h - padT - padB;

    plotCtx.fillStyle = "#0f172a";
    plotCtx.fillRect(0, 0, w, h);

    plotCtx.strokeStyle = "rgba(148,163,184,0.18)";
    plotCtx.lineWidth = 1;
    for (let g = 0; g <= 4; g++) {
      const y = padT + (g / 4) * ph;
      plotCtx.beginPath();
      plotCtx.moveTo(padL, y);
      plotCtx.lineTo(w - padR, y);
      plotCtx.stroke();
    }

    const mat = phys.mat;
    plotCtx.font = "10px Segoe UI, sans-serif";

    if (state.activePlot === "rt") {
      const maxT = 150;
      const maxR = mat.r300 * 0.7;

      // Copper Reference curve (dashed gray)
      plotCtx.strokeStyle = "#94a3b8";
      plotCtx.setLineDash([4, 3]);
      plotCtx.lineWidth = 1.5;
      plotCtx.beginPath();
      for (let i = 0; i <= 100; i++) {
        const t = (i / 100) * maxT;
        const rCu = 0.14 + 0.55 * Math.pow(t / 150, 1.3);
        const px = padL + (t / maxT) * pw;
        const py = h - padB - Math.min(1, rCu / maxR) * ph;
        if (i === 0) plotCtx.moveTo(px, py);
        else plotCtx.lineTo(px, py);
      }
      plotCtx.stroke();
      plotCtx.setLineDash([]);

      // Superconductor R(T)
      plotCtx.strokeStyle = "#38bdf8";
      plotCtx.lineWidth = 2.4;
      plotCtx.beginPath();
      for (let i = 0; i <= 150; i++) {
        const t = (i / 150) * maxT;
        const bcT = mat.type === 2 ? criticalFieldAtT(mat.bc2_0, t, mat.tc) : criticalFieldAtT(mat.bc0, t, mat.tc);
        const isSc = t < mat.tc && state.bAppT < bcT;
        const r = isSc ? 0 : normalResistance(mat, t);
        const px = padL + (t / maxT) * pw;
        const py = h - padB - Math.min(1, r / maxR) * ph;
        if (i === 0) plotCtx.moveTo(px, py);
        else plotCtx.lineTo(px, py);
      }
      plotCtx.stroke();

      // Current marker
      const cx = padL + (state.tempK / maxT) * pw;
      const cy = h - padB - Math.min(1, phys.resistanceOhm / maxR) * ph;
      plotCtx.fillStyle = "#f37021";
      plotCtx.beginPath();
      plotCtx.arc(cx, cy, 5, 0, Math.PI * 2);
      plotCtx.fill();

      plotCtx.fillStyle = "#cbd5e1";
      plotCtx.fillText("0 K", padL, h - 8);
      plotCtx.fillText("150 K", w - padR - 28, h - 8);
      plotCtx.fillText("R (Ω)", 6, padT + 10);
      document.getElementById("plot-summary").textContent =
        `Blue: ${mat.name} (Tc=${mat.tc} K) | Dashed: Copper residual R0`;
    } else if (state.activePlot === "bt") {
      const maxT = mat.tc * 1.15;
      const maxB = mat.type === 2 ? Math.max(0.5, Math.min(1.0, mat.bc2_0 * 1.15)) : mat.bc0 * 1.35;

      // Bc1 curve
      plotCtx.strokeStyle = "#10b981";
      plotCtx.lineWidth = 2.2;
      plotCtx.beginPath();
      for (let i = 0; i <= 100; i++) {
        const t = (i / 100) * mat.tc;
        const b = criticalFieldAtT(mat.bc0, t, mat.tc);
        const px = padL + (t / maxT) * pw;
        const py = h - padB - Math.min(1, b / maxB) * ph;
        if (i === 0) plotCtx.moveTo(px, py);
        else plotCtx.lineTo(px, py);
      }
      plotCtx.stroke();

      if (mat.type === 2) {
        plotCtx.strokeStyle = "#f472b6";
        plotCtx.lineWidth = 2.0;
        plotCtx.beginPath();
        for (let i = 0; i <= 100; i++) {
          const t = (i / 100) * mat.tc;
          const b2 = criticalFieldAtT(mat.bc2_0, t, mat.tc);
          const px = padL + (t / maxT) * pw;
          const py = h - padB - Math.min(1, b2 / maxB) * ph;
          if (i === 0) plotCtx.moveTo(px, py);
          else plotCtx.lineTo(px, py);
        }
        plotCtx.stroke();
      }

      // Operating point
      const cx = padL + Math.min(1, state.tempK / maxT) * pw;
      const cy = h - padB - Math.min(1, state.bAppT / maxB) * ph;
      plotCtx.fillStyle = "#fde047";
      plotCtx.beginPath();
      plotCtx.arc(cx, cy, 5, 0, Math.PI * 2);
      plotCtx.fill();

      plotCtx.fillStyle = "#cbd5e1";
      plotCtx.fillText("0 K", padL, h - 8);
      plotCtx.fillText(`${maxT.toFixed(1)} K`, w - padR - 36, h - 8);
      plotCtx.fillText("B (T)", 6, padT + 10);
      document.getElementById("plot-summary").textContent =
        mat.type === 2
          ? `Green: Bc1(T) | Pink: Bc2(T) | Yellow Dot: (T=${state.tempK} K, B=${state.bAppT.toFixed(3)} T)`
          : `Parabolic Bc(T) = Bc(0)[1 - (T/Tc)²] | Yellow Dot: Operating State`;
    } else {
      // M vs H Magnetization
      const maxH = mat.type === 2 ? Math.min(0.8, mat.bc2_0 * 1.1) : mat.bc0 * 1.35;
      const maxM = Math.max(mat.bc0, 0.08);
      const yZero = padT + 0.1 * ph;
      const mSpan = 0.85 * ph;

      plotCtx.strokeStyle = "rgba(255,255,255,0.35)";
      plotCtx.beginPath();
      plotCtx.moveTo(padL, yZero);
      plotCtx.lineTo(w - padR, yZero);
      plotCtx.stroke();

      plotCtx.strokeStyle = "#38bdf8";
      plotCtx.lineWidth = 2.2;
      plotCtx.beginPath();
      for (let i = 0; i <= 120; i++) {
        const hVal = (i / 120) * maxH;
        let mMag = 0;
        if (state.tempK < mat.tc) {
          if (hVal < phys.bc1T) {
            mMag = -hVal;
          } else if (mat.type === 2 && hVal < phys.bc2T) {
            const frac = (hVal - phys.bc1T) / Math.max(1e-6, phys.bc2T - phys.bc1T);
            mMag = -phys.bc1T * (1 - frac);
          }
        }
        const px = padL + (hVal / maxH) * pw;
        const py = yZero - (mMag / maxM) * mSpan;
        if (i === 0) plotCtx.moveTo(px, py);
        else plotCtx.lineTo(px, py);
      }
      plotCtx.stroke();

      plotCtx.fillStyle = "#cbd5e1";
      plotCtx.fillText("0 T", padL, h - 8);
      plotCtx.fillText(`${maxH.toFixed(2)} T`, w - padR - 32, h - 8);
      plotCtx.fillText("-M", 8, h - padB);
      document.getElementById("plot-summary").textContent =
        mat.type === 1
          ? "Type-I: Linear M = -H up to Bc, then abrupt collapse to 0."
          : "Type-II: Linear M = -H up to Bc1, gradual Abrikosov tail to Bc2.";
    }
  }

  // =========================================================================
  // 5. UI SYNC & OBSERVATION TABLE
  // =========================================================================
  function updateUI() {
    const phys = computePhysics();
    const card = document.getElementById("hud-phase-card");
    card.classList.remove("meissner", "mixed", "normal");

    let phaseLabel = "NORMAL STATE";
    if (phys.phase === "MEISSNER") {
      phaseLabel = "MEISSNER STATE";
      card.classList.add("meissner");
    } else if (phys.phase === "MIXED") {
      phaseLabel = "MIXED (VORTEX)";
      card.classList.add("mixed");
    } else if (phys.phase === "PERFECT_TRAPPED") {
      phaseLabel = "FLUX TRAPPED";
      card.classList.add("normal");
    } else {
      card.classList.add("normal");
    }

    document.getElementById("hud-phase").textContent = phaseLabel;
    document.getElementById("hud-res").textContent = `${phys.resistanceOhm.toFixed(4)} Ω`;
    document.getElementById("hud-bint").textContent = `${phys.bIntT.toFixed(3)} T`;
    document.getElementById("hud-chi").textContent = phys.chi.toFixed(2);
    document.getElementById("hud-lambda").textContent = Number.isFinite(phys.lambdaNm) ? `${phys.lambdaNm.toFixed(0)} nm` : "∞ (Normal)";

    document.getElementById("val-temp").textContent = `${state.tempK.toFixed(1)} K`;
    document.getElementById("val-bfield").textContent = `${state.bAppT.toFixed(3)} T`;

    document.getElementById("sb-title").textContent = phys.mat.fullName;
    if (phys.phase === "MEISSNER") {
      document.getElementById("sb-desc").textContent =
        `Perfect diamagnetism (χ = -1): Flux expelled! Magnet levitating at ${phys.levitationMm.toFixed(1)} mm.`;
    } else if (phys.phase === "MIXED") {
      document.getElementById("sb-desc").textContent =
        `Abrikosov Vortex State (Bc1 < B < Bc2): Quantized fluxoids pin magnet at ${phys.levitationMm.toFixed(1)} mm.`;
    } else if (phys.phase === "PERFECT_TRAPPED") {
      document.getElementById("sb-desc").textContent =
        "Hypothetical Perfect Conductor (ρ = 0): Field-cooled flux remains trapped inside — no Meissner expulsion!";
    } else {
      document.getElementById("sb-desc").textContent =
        `Normal resistive state (T ≥ Tc or B ≥ Bc): Flux penetrates freely; magnet rests on sample.`;
    }

    // Update 3D materials & visibility
    scMat.color.setHex(phys.mat.color);
    scMat.roughness = phys.mat.roughness;
    screeningRing.visible = phys.phase === "MEISSNER" || phys.phase === "MIXED";
    vortexGroup.visible = phys.phase === "MIXED";
    document.getElementById("legend-vortex").classList.toggle("hidden", phys.phase !== "MIXED");
    cryoLiquid.visible = state.tempK <= 105;
    vaporPoints.visible = state.tempK <= 115;

    drawPlots(phys);
    return phys;
  }

  function renderTable() {
    const tbody = document.getElementById("obs-tbody");
    document.getElementById("obs-count").textContent = state.observations.length;
    if (state.observations.length === 0) {
      tbody.innerHTML = `<tr class="empty-row"><td colspan="7">No readings logged yet.</td></tr>`;
      return;
    }
    tbody.innerHTML = state.observations
      .map(
        (o, i) => `
      <tr>
        <td>${i + 1}</td>
        <td>${o.mat}</td>
        <td>${o.tempK.toFixed(1)}</td>
        <td>${o.bAppT.toFixed(3)}</td>
        <td>${o.phase}</td>
        <td>${o.bIntT.toFixed(3)}</td>
        <td>${o.levMm.toFixed(1)}mm</td>
      </tr>`
      )
      .join("");
  }

  // Event Listeners
  document.getElementById("sel-material").addEventListener("change", (e) => {
    state.matKey = e.target.value;
    updateUI();
  });

  document.querySelectorAll("#cool-tabs .mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#cool-tabs .mode-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.coolMode = btn.dataset.cool;
      updateUI();
    });
  });

  const sliderTemp = document.getElementById("slider-temp");
  sliderTemp.addEventListener("input", (e) => {
    state.tempK = parseFloat(e.target.value);
    document.querySelectorAll(".chip[data-temp]").forEach((c) => c.classList.remove("active"));
    updateUI();
  });

  document.querySelectorAll(".chip[data-temp]").forEach((chip) => {
    chip.addEventListener("click", () => {
      state.tempK = parseFloat(chip.dataset.temp);
      sliderTemp.value = state.tempK;
      document.querySelectorAll(".chip[data-temp]").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      updateUI();
    });
  });

  const sliderB = document.getElementById("slider-bfield");
  sliderB.addEventListener("input", (e) => {
    state.bAppT = parseFloat(e.target.value);
    updateUI();
  });

  document.querySelectorAll(".chip[data-b]").forEach((chip) => {
    chip.addEventListener("click", () => {
      state.bAppT = parseFloat(chip.dataset.b);
      sliderB.value = state.bAppT;
      updateUI();
    });
  });

  const CAM_PRESETS = {
    iso: { pos: [4.2, 3.3, 5.8], target: [0, 1.05, 0] },
    close: { pos: [2.2, 1.85, 2.7], target: [0, 1.15, 0] },
    side: { pos: [0, 1.4, 5.4], target: [0, 1.0, 0] },
    top: { pos: [0, 7.2, 0.01], target: [0, 0.66, 0] }
  };

  document.querySelectorAll(".cam-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".cam-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const p = CAM_PRESETS[btn.dataset.cam];
      camera.position.set(...p.pos);
      controls.target.set(...p.target);
      controls.update();
    });
  });

  document.querySelectorAll(".plot-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".plot-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      state.activePlot = tab.dataset.plot;
      updateUI();
    });
  });

  document.getElementById("btn-record").addEventListener("click", () => {
    const phys = computePhysics();
    state.observations.push({
      mat: phys.mat.name,
      tempK: state.tempK,
      bAppT: state.bAppT,
      phase: phys.phase === "MEISSNER" ? "Meissner" : phys.phase === "MIXED" ? "Mixed" : "Normal",
      bIntT: phys.bIntT,
      levMm: phys.levitationMm
    });
    renderTable();
  });

  document.getElementById("btn-clear-obs").addEventListener("click", () => {
    state.observations = [];
    renderTable();
  });

  document.getElementById("btn-export-csv").addEventListener("click", () => {
    if (state.observations.length === 0) return;
    const header = "No,Material,Temp_K,B_app_T,Phase,B_int_T,Levitation_mm\n";
    const rows = state.observations
      .map((o, i) => `${i + 1},${o.mat},${o.tempK},${o.bAppT},${o.phase},${o.bIntT.toFixed(4)},${o.levMm.toFixed(2)}`)
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "superconductivity_meissner_data.csv";
    a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById("btn-reset").addEventListener("click", () => {
    state.matKey = "ybco";
    state.coolMode = "fc";
    state.tempK = 77.0;
    state.bAppT = 0.006;
    document.getElementById("sel-material").value = "ybco";
    sliderTemp.value = 77.0;
    sliderB.value = 0.006;
    document.querySelectorAll("#cool-tabs .mode-btn").forEach((b) => b.classList.toggle("active", b.dataset.cool === "fc"));
    updateUI();
  });

  window.addEventListener("resize", () => {
    const w = container.clientWidth;
    const h = Math.max(1, container.clientHeight);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });

  // Render loop
  let lastT = performance.now();
  function animate(now) {
    requestAnimationFrame(animate);
    const dt = Math.min(0.05, (now - lastT) / 1000);
    lastT = now;

    const phys = computePhysics();
    const targetMagY = phys.levitationMm > 0 ? 0.92 + (phys.levitationMm / 20.0) * 0.95 + Math.sin(now * 0.003) * 0.035 : 0.89;
    state.magnetY += (targetMagY - state.magnetY) * Math.min(1, dt * 7.5);
    magnetGroup.position.y = state.magnetY;

    if (screeningRing.visible) {
      ringMat.opacity = 0.55 + 0.35 * Math.sin(now * 0.006);
    }

    if (vaporPoints.visible) {
      for (let i = 0; i < VAPOR_N; i++) {
        vaporPos[i * 3 + 1] += 0.35 * dt;
        if (vaporPos[i * 3 + 1] > 1.9) {
          vaporPos[i * 3 + 1] = 0.25;
          vaporPos[i * 3] = (Math.random() - 0.5) * 2.8;
        }
      }
      vaporGeo.attributes.position.needsUpdate = true;
    }

    updateFieldLines(phys, state.magnetY);
    controls.update();
    renderer.render(scene, camera);
  }

  updateUI();
  requestAnimationFrame(animate);
})();
