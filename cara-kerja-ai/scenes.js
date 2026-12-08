// PROMPT TO ANSWER — 5 Interactive 3D Blueprint Cutaway Scenes (Three.js r128)
// Built by PT Zul Labs Teknologi (@zullabs.id)

(function () {
  const INK = 0x1e293b;

  function addPart(parent, geo, hex, opts = {}) {
    const mat = new THREE.MeshStandardMaterial({
      color: hex,
      roughness: opts.roughness ?? 0.55,
      metalness: opts.metalness ?? 0.12,
      transparent: !!opts.opacity,
      opacity: opts.opacity ?? 1,
      emissive: opts.emissive ?? 0x000000,
      emissiveIntensity: opts.emissiveIntensity ?? 0,
      flatShading: opts.flat !== false,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    if (opts.pos) mesh.position.set(...opts.pos);
    if (opts.rot) mesh.rotation.set(...opts.rot);
    if (!opts.noEdges) {
      const edges = new THREE.EdgesGeometry(geo, opts.edgeAngle ?? 24);
      const line = new THREE.LineSegments(
        edges,
        new THREE.LineBasicMaterial({ color: opts.edgeColor ?? INK, transparent: !!opts.edgeOpacity, opacity: opts.edgeOpacity ?? 0.88 })
      );
      mesh.add(line);
    }
    parent.add(mesh);
    return mesh;
  }

  function makeGear(radius, teeth, depth, hex) {
    const g = new THREE.Group();
    addPart(g, new THREE.CylinderGeometry(radius * 0.86, radius * 0.86, depth, 20), hex, { rot: [Math.PI / 2, 0, 0] });
    addPart(g, new THREE.CylinderGeometry(radius * 0.28, radius * 0.28, depth * 1.35, 14), 0x334155, { rot: [Math.PI / 2, 0, 0] });
    for (let i = 0; i < teeth; i++) {
      const a = (i / teeth) * Math.PI * 2;
      const tooth = addPart(g, new THREE.BoxGeometry(radius * 0.24, radius * 0.24, depth * 0.9), hex, {
        pos: [Math.cos(a) * radius * 0.94, Math.sin(a) * radius * 0.94, 0],
        rot: [0, 0, a],
      });
      tooth.castShadow = false;
    }
    return g;
  }

  // =========================================================================
  // LESSON 1: TOKENIZER (Pemecah Teks BPE Cutaway Machine)
  // =========================================================================
  function buildTokenizer() {
    const root = new THREE.Group();
    // Baseplate & conveyor frame
    addPart(root, new THREE.BoxGeometry(7.2, 0.45, 2.5), 0x334155, { pos: [0, -1.15, 0] });
    addPart(root, new THREE.BoxGeometry(6.8, 0.22, 1.85), 0x475569, { pos: [0, -0.82, 0] });

    // Conveyor rollers
    const rollers = [];
    for (let i = -3; i <= 3; i++) {
      const r = addPart(root, new THREE.CylinderGeometry(0.18, 0.18, 2.1, 14), 0x94a3b8, {
        pos: [i * 1.0, -0.88, 0],
        rot: [Math.PI / 2, 0, 0],
      });
      rollers.push(r);
    }

    // Cutaway Slicer Chamber Housing (open front so blade & gears are fully visible!)
    addPart(root, new THREE.BoxGeometry(2.3, 2.9, 0.22), 0x1e293b, { pos: [-0.2, 0.55, -1.05] }); // back wall
    addPart(root, new THREE.BoxGeometry(2.3, 0.26, 2.3), 0x8f231e, { pos: [-0.2, 1.98, 0] }); // crimson roof cap
    addPart(root, new THREE.BoxGeometry(0.22, 2.8, 2.2), 0x475569, { pos: [-1.28, 0.52, 0] }); // left pillar
    addPart(root, new THREE.BoxGeometry(0.22, 2.8, 2.2), 0x475569, { pos: [0.88, 0.52, 0] }); // right pillar

    // Spinning Brass BPE Gears mounted on the cutaway arch
    const gearA = makeGear(0.68, 12, 0.22, 0xd97706);
    gearA.position.set(-0.68, 1.25, 0.72);
    root.add(gearA);

    const gearB = makeGear(0.46, 9, 0.22, 0x0ea5e9);
    gearB.position.set(0.32, 1.25, 0.72);
    root.add(gearB);

    // Oscillating Slicer Blade + Laser Guide
    const bladeGrp = new THREE.Group();
    addPart(bladeGrp, new THREE.BoxGeometry(0.12, 1.05, 1.65), 0xe2e8f0, { pos: [-0.2, 0.48, 0], metalness: 0.4 });
    addPart(bladeGrp, new THREE.BoxGeometry(0.06, 0.16, 1.7), 0xdc2626, {
      pos: [-0.2, -0.04, 0],
      emissive: 0xdc2626,
      emissiveIntensity: 0.45,
    });
    root.add(bladeGrp);

    // Input raw text beam entering from left
    const inputBar = addPart(root, new THREE.BoxGeometry(2.2, 0.52, 1.15), 0xeab308, { pos: [-2.45, -0.4, 0] });

    // Moving Output Token Cubes sliding right
    const tokenColors = [0x0ea5e9, 0x059669, 0xd97706, 0x0ea5e9, 0x8f231e];
    const tokens = [];
    for (let i = 0; i < 5; i++) {
      const tk = new THREE.Group();
      addPart(tk, new THREE.BoxGeometry(0.72, 0.58, 1.08), tokenColors[i % tokenColors.length]);
      addPart(tk, new THREE.BoxGeometry(0.42, 0.12, 0.62), 0xfef3c7, { pos: [0, 0.34, 0] });
      tk.position.set(0.4 + i * 0.92, -0.36, 0);
      root.add(tk);
      tokens.push(tk);
    }

    // Dictionary Lookup Tower on far right
    addPart(root, new THREE.BoxGeometry(1.15, 2.2, 1.45), 0x1e293b, { pos: [3.25, 0.15, -0.15] });
    for (let r = 0; r < 4; r++) {
      addPart(root, new THREE.BoxGeometry(0.76, 0.24, 0.12), r % 2 === 0 ? 0x00c8a8 : 0xf59e0b, {
        pos: [3.25, -0.45 + r * 0.42, 0.62],
        emissive: r % 2 === 0 ? 0x00c8a8 : 0xf59e0b,
        emissiveIntensity: 0.3,
      });
    }

    return {
      root,
      cameraPos: [3.6, 2.6, 7.6],
      target: [0.2, 0.15, 0],
      labels: [
        { pos: new THREE.Vector3(-2.5, 0.2, 0.5), id: 'TEKS PROMPT', en: 'RAW PROMPT' },
        { pos: new THREE.Vector3(-0.2, 2.2, 0.2), id: 'PEMOTONG BPE', en: 'BPE SLICER' },
        { pos: new THREE.Vector3(-0.7, 1.35, 1.0), id: 'RODA GIGI TOKEN', en: 'TOKEN GEARS' },
        { pos: new THREE.Vector3(1.5, 0.25, 0.6), id: 'BLOK TOKEN (ID)', en: 'TOKEN BLOCKS' },
        { pos: new THREE.Vector3(3.25, 1.45, 0.2), id: 'KAMUS 100K ID', en: '100K VOCAB' },
      ],
      update(t, dt, ctrl) {
        const sp = ctrl.speed;
        gearA.rotation.z -= dt * 2.1 * sp;
        gearB.rotation.z += dt * 3.0 * sp;
        rollers.forEach((r) => (r.rotation.z -= dt * 2.8 * sp));
        const chop = Math.abs(Math.sin(t * 2.8 * sp));
        bladeGrp.position.y = -0.35 + chop * 0.62;
        inputBar.position.x = -2.55 + Math.sin(t * 2.8 * sp) * 0.16;
        tokens.forEach((tk, idx) => {
          const cycle = ((t * 0.85 * sp + idx * 0.2) % 1.0);
          tk.position.x = 0.25 + cycle * 2.65;
          tk.position.y = -0.36 + Math.abs(Math.sin(cycle * Math.PI * 3)) * 0.08;
        });
      },
    };
  }

  // =========================================================================
  // LESSON 2: EMBEDDING 3D (Ruang Vektor Makna)
  // =========================================================================
  function buildEmbedding() {
    const root = new THREE.Group();

    // Blueprint 3D Coordinate Stage Base
    addPart(root, new THREE.BoxGeometry(6.4, 0.24, 6.4), 0x334155, { pos: [0, -1.85, 0] });
    // Grid lines on stage
    const grid = new THREE.GridHelper(6.0, 10, 0x8f231e, 0x94a3b8);
    grid.position.y = -1.72;
    root.add(grid);

    // 3 Crisp Blueprint Axes (X, Y, Z)
    addPart(root, new THREE.CylinderGeometry(0.055, 0.055, 5.4, 10), 0xdc2626, { pos: [0, -1.65, 0], rot: [0, 0, Math.PI / 2], noEdges: true });
    addPart(root, new THREE.CylinderGeometry(0.055, 0.055, 4.4, 10), 0x059669, { pos: [0, 0.55, 0], noEdges: true });
    addPart(root, new THREE.CylinderGeometry(0.055, 0.055, 5.4, 10), 0x0ea5e9, { pos: [0, -1.65, 0], rot: [Math.PI / 2, 0, 0], noEdges: true });

    // Origin Core Hub
    const origin = addPart(root, new THREE.OctahedronGeometry(0.36, 0), 0x1e293b, { pos: [0, -0.1, 0] });

    // 3 Semantic Clusters (Tech = Cyan, Nature = Emerald, Coffee/Food = Amber)
    const clusters = [
      {
        color: 0x0ea5e9,
        nodes: [
          [-1.85, 1.35, 0.85],
          [-1.25, 1.85, 0.25],
          [-2.15, 0.95, -0.15],
          [-1.45, 1.1, 1.35],
        ],
      },
      {
        color: 0x059669,
        nodes: [
          [1.85, 1.25, -0.95],
          [1.3, 1.75, -0.4],
          [2.25, 0.85, -0.25],
          [1.6, 0.95, -1.45],
        ],
      },
      {
        color: 0xd97706,
        nodes: [
          [0.25, -0.65, 1.75],
          [0.85, -0.35, 1.35],
          [-0.25, -0.85, 1.2],
        ],
      },
    ];

    const orbs = [];
    clusters.forEach((cl) => {
      // Connect cluster nodes to each other with cosine-similarity rods
      for (let i = 0; i < cl.nodes.length; i++) {
        const p = cl.nodes[i];
        const orb = addPart(root, new THREE.IcosahedronGeometry(0.32, 1), cl.color, {
          pos: p,
          emissive: cl.color,
          emissiveIntensity: 0.16,
        });
        orbs.push({ mesh: orb, base: new THREE.Vector3(...p), phase: i * 1.1 + cl.color * 0.0001 });

        // Thin vector ray from origin to each semantic point
        const pts = [new THREE.Vector3(0, -0.1, 0), new THREE.Vector3(...p)];
        const rayGeo = new THREE.BufferGeometry().setFromPoints(pts);
        root.add(new THREE.Line(rayGeo, new THREE.LineBasicMaterial({ color: cl.color, transparent: true, opacity: 0.48 })));

        if (i > 0) {
          const cGeo = new THREE.BufferGeometry().setFromPoints([
            new THREE.Vector3(...cl.nodes[0]),
            new THREE.Vector3(...p),
          ]);
          root.add(new THREE.Line(cGeo, new THREE.LineBasicMaterial({ color: INK, transparent: true, opacity: 0.55 })));
        }
      }
    });

    // Scanning Radar Ring
    const ring = addPart(root, new THREE.TorusGeometry(2.35, 0.045, 10, 48), 0x8f231e, {
      pos: [0, 0.25, 0],
      rot: [Math.PI / 2, 0, 0],
      noEdges: true,
    });

    return {
      root,
      cameraPos: [4.8, 3.1, 6.8],
      target: [0, 0.25, 0],
      labels: [
        { pos: new THREE.Vector3(-1.75, 2.25, 0.5), id: 'KLASTER AI & KODE', en: 'AI & CODE CLUSTER' },
        { pos: new THREE.Vector3(1.8, 2.15, -0.7), id: 'KLASTER ALAM', en: 'NATURE CLUSTER' },
        { pos: new THREE.Vector3(0.35, -0.05, 1.95), id: 'KLASTER KULINER', en: 'FOOD CLUSTER' },
        { pos: new THREE.Vector3(0, -0.55, 0), id: 'TITIK ASAL (0,0,0)', en: 'ORIGIN (0,0,0)' },
        { pos: new THREE.Vector3(2.4, 0.45, 0.9), id: 'JARAK COSINE', en: 'COSINE DISTANCE' },
      ],
      update(t, dt, ctrl) {
        const sp = ctrl.speed;
        origin.rotation.y += dt * 1.4 * sp;
        ring.rotation.z += dt * 0.65 * sp;
        ring.position.y = 0.25 + Math.sin(t * 1.4 * sp) * 0.55;
        orbs.forEach((o, idx) => {
          o.mesh.position.y = o.base.y + Math.sin(t * 2.0 * sp + idx) * 0.14;
          o.mesh.rotation.y += dt * 0.9 * sp;
        });
      },
    };
  }

  // =========================================================================
  // LESSON 3: SELF-ATTENTION HEADS (Mesin Fokus Q · K · V)
  // =========================================================================
  function buildAttention() {
    const root = new THREE.Group();

    // Stepped Circular Precision Pedestal Base
    addPart(root, new THREE.CylinderGeometry(3.45, 3.7, 0.36, 32), 0x334155, { pos: [0, -1.45, 0] });
    addPart(root, new THREE.CylinderGeometry(2.65, 2.8, 0.24, 32), 0x475569, { pos: [0, -1.18, 0] });

    // Central Attention Rotor Hub (Cutaway Cylinder)
    const hub = new THREE.Group();
    addPart(hub, new THREE.CylinderGeometry(0.95, 0.95, 1.35, 20), 0x8f231e, { pos: [0, 0.15, 0] });
    addPart(hub, new THREE.CylinderGeometry(0.58, 0.58, 1.65, 16), 0xd97706, { pos: [0, 0.2, 0] });
    // 4 Orbiting Q / K / V Attention Head Satellites
    const headCols = [0x0ea5e9, 0x059669, 0xd97706, 0xdc2626];
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      const hx = Math.cos(a) * 1.55;
      const hz = Math.sin(a) * 1.55;
      addPart(hub, new THREE.BoxGeometry(0.52, 0.52, 0.52), headCols[i], {
        pos: [hx, 0.85, hz],
        rot: [0, -a, 0],
        emissive: headCols[i],
        emissiveIntensity: 0.18,
      });
      // Strut arm to hub
      addPart(hub, new THREE.BoxGeometry(0.85, 0.12, 0.14), 0x94a3b8, {
        pos: [hx * 0.62, 0.85, hz * 0.62],
        rot: [0, -a, 0],
      });
    }
    root.add(hub);

    // 5 Token Pedestals around the front semicircle ("Bank", "di", "tepi", "sungai", "deras")
    const tokPos = [
      [-2.6, -0.78, 1.15],
      [-1.35, -0.78, 2.1],
      [0.0, -0.78, 2.45],
      [1.35, -0.78, 2.1],
      [2.6, -0.78, 1.15],
    ];
    tokPos.forEach((p, idx) => {
      const isFocus = idx === 0 || idx === 3; // "Bank" <-> "sungai"
      addPart(root, new THREE.BoxGeometry(0.76, 0.64, 0.76), isFocus ? 0x059669 : 0x64748b, {
        pos: p,
        emissive: isFocus ? 0x059669 : 0x000000,
        emissiveIntensity: isFocus ? 0.22 : 0,
      });
    });

    // Strong Luminous Attention Arc: Token 0 ("Bank") -> Token 3 ("sungai")
    const curveStrong = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-2.6, -0.4, 1.15),
      new THREE.Vector3(-0.7, 2.15, 1.55),
      new THREE.Vector3(1.35, -0.4, 2.1),
    ]);
    addPart(root, new THREE.TubeGeometry(curveStrong, 36, 0.11, 10, false), 0x059669, {
      emissive: 0x059669,
      emissiveIntensity: 0.35,
      noEdges: true,
    });

    // Secondary Attention Arc: Token 0 -> Token 4 ("deras")
    const curveMed = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-2.6, -0.4, 1.15),
      new THREE.Vector3(0.0, 1.65, 0.65),
      new THREE.Vector3(2.6, -0.4, 1.15),
    ]);
    addPart(root, new THREE.TubeGeometry(curveMed, 32, 0.055, 8, false), 0x0ea5e9, {
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.25,
      noEdges: true,
    });

    // Travelling Signal Beads along the strong attention arc
    const beads = [];
    for (let i = 0; i < 3; i++) {
      const b = addPart(root, new THREE.SphereGeometry(0.18, 12, 12), 0xfef08a, {
        emissive: 0xf59e0b,
        emissiveIntensity: 0.65,
        noEdges: true,
      });
      beads.push(b);
    }

    return {
      root,
      cameraPos: [0.4, 3.1, 7.6],
      target: [0, 0.15, 0.5],
      labels: [
        { pos: new THREE.Vector3(0, 1.55, 0), id: '4 ATTENTION HEADS (Q·K·V)', en: '4 ATTENTION HEADS' },
        { pos: new THREE.Vector3(-2.6, -0.1, 1.3), id: 'TOKEN: "BANK"', en: 'TOKEN: "BANK"' },
        { pos: new THREE.Vector3(1.45, -0.1, 2.3), id: 'TOKEN: "SUNGAI" (0.86)', en: 'TOKEN: "RIVER" (0.86)' },
        { pos: new THREE.Vector3(-0.6, 2.25, 1.55), id: 'BOBOT FOKUS KUAT', en: 'HIGH ATTENTION ARC' },
      ],
      update(t, dt, ctrl) {
        const sp = ctrl.speed;
        hub.rotation.y += dt * 1.15 * sp;
        beads.forEach((b, idx) => {
          const u = Math.min(0.999, Math.max(0.001, ((t * 0.55 * sp + idx / 3) % 1.0)));
          const pt = curveStrong.getPoint(u);
          if (pt) b.position.copy(pt);
        });
      },
    };
  }

  // =========================================================================
  // LESSON 4: TRANSFORMER ENGINE STACK (Blok Lapisan & Pipa Residual)
  // =========================================================================
  function buildTransformer() {
    const root = new THREE.Group();

    // Heavy Engine Base Pedestal
    addPart(root, new THREE.BoxGeometry(4.4, 0.42, 3.2), 0x334155, { pos: [0, -2.25, 0] });

    // 4 Cutaway Transformer Layer Blocks stacked vertically (Open Front Cutaway!)
    const layers = [];
    const layerColors = [0x0ea5e9, 0x059669, 0xd97706, 0x8f231e];
    for (let i = 0; i < 4; i++) {
      const y = -1.35 + i * 1.12;
      // Cutaway U-shaped housing (back + left + right walls)
      addPart(root, new THREE.BoxGeometry(3.2, 0.88, 0.22), 0x1e293b, { pos: [0, y, -0.95] });
      addPart(root, new THREE.BoxGeometry(0.24, 0.88, 1.95), 0x475569, { pos: [-1.52, y, 0] });
      addPart(root, new THREE.BoxGeometry(0.24, 0.88, 1.95), 0x475569, { pos: [1.52, y, 0] });
      addPart(root, new THREE.BoxGeometry(3.28, 0.14, 2.05), 0x64748b, { pos: [0, y - 0.44, 0] });

      // Glowing Internal MLP + Attention Cores inside the cutaway
      const coreL = addPart(root, new THREE.BoxGeometry(1.1, 0.52, 1.1), layerColors[i], {
        pos: [-0.62, y, 0.05],
        emissive: layerColors[i],
        emissiveIntensity: 0.15,
      });
      const coreR = addPart(root, new THREE.CylinderGeometry(0.38, 0.38, 0.56, 12), 0xf59e0b, {
        pos: [0.68, y, 0.05],
        emissive: 0xf59e0b,
        emissiveIntensity: 0.12,
      });
      layers.push({ y, coreL, coreR, color: layerColors[i] });
    }

    // Top Output Cap
    addPart(root, new THREE.BoxGeometry(3.4, 0.28, 2.2), 0x1e293b, { pos: [0, 2.58, 0] });

    // Signature External Curved Brass Residual Bypass Pipes (like exhaust manifolds!)
    const pipeCurveL = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.65, -1.45, 0.2),
      new THREE.Vector3(-2.55, -0.45, 0.35),
      new THREE.Vector3(-2.55, 1.15, 0.35),
      new THREE.Vector3(-1.65, 2.15, 0.2),
    ]);
    addPart(root, new THREE.TubeGeometry(pipeCurveL, 32, 0.16, 12, false), 0xd97706, { metalness: 0.35 });

    const pipeCurveR = new THREE.CatmullRomCurve3([
      new THREE.Vector3(1.65, -1.45, 0.2),
      new THREE.Vector3(2.55, -0.45, 0.35),
      new THREE.Vector3(2.55, 1.15, 0.35),
      new THREE.Vector3(1.65, 2.15, 0.2),
    ]);
    addPart(root, new THREE.TubeGeometry(pipeCurveR, 32, 0.16, 12, false), 0x0ea5e9, { metalness: 0.35 });

    // Vertical Rising Signal Pulses
    const pulses = [];
    for (let k = 0; k < 4; k++) {
      const p = addPart(root, new THREE.SphereGeometry(0.22, 12, 12), 0xfef08a, {
        emissive: 0x00e5c7,
        emissiveIntensity: 0.7,
        noEdges: true,
      });
      pulses.push(p);
    }

    return {
      root,
      cameraPos: [4.2, 1.5, 8.2],
      target: [0, 0.25, 0],
      labels: [
        { pos: new THREE.Vector3(-0.6, 2.05, 0.8), id: 'BLOK ATTENTION', en: 'ATTENTION BLOCK' },
        { pos: new THREE.Vector3(0.7, 0.95, 0.8), id: 'NEURAL MLP', en: 'FEED-FORWARD MLP' },
        { pos: new THREE.Vector3(-2.75, 0.4, 0.4), id: 'PIPA RESIDUAL', en: 'RESIDUAL BYPASS' },
        { pos: new THREE.Vector3(0, -1.85, 0.9), id: 'LAYER NORM', en: 'LAYER NORM' },
      ],
      update(t, dt, ctrl) {
        const sp = ctrl.speed;
        const waveY = -1.6 + ((t * 1.4 * sp) % 4.3);
        layers.forEach((L) => {
          const dist = Math.abs(waveY - L.y);
          const glow = Math.max(0.1, 0.85 - dist * 0.65);
          L.coreL.material.emissiveIntensity = glow;
          L.coreR.material.emissiveIntensity = glow * 0.8;
          L.coreR.rotation.y += dt * (1.2 + glow * 2.5) * sp;
        });
        pulses.forEach((p, idx) => {
          const u = Math.min(0.999, Math.max(0.001, (t * 0.45 * sp + idx * 0.25) % 1.0));
          const pt = idx % 2 === 0 ? pipeCurveL.getPoint(u) : pipeCurveR.getPoint(u);
          if (pt) p.position.copy(pt);
        });
      },
    };
  }

  // =========================================================================
  // LESSON 5: SOFTMAX & TEMPERATURE (Pemilih Token Berikutnya)
  // =========================================================================
  function buildSoftmax() {
    const root = new THREE.Group();

    // Platform
    addPart(root, new THREE.BoxGeometry(6.8, 0.38, 2.8), 0x334155, { pos: [0, -1.65, 0] });

    // Overhead Gantry Rail & Sliding Brass Selector Head
    addPart(root, new THREE.BoxGeometry(6.6, 0.22, 0.32), 0x1e293b, { pos: [0, 2.25, 0] });
    addPart(root, new THREE.BoxGeometry(0.28, 3.9, 0.42), 0x475569, { pos: [-3.15, 0.35, 0] });
    addPart(root, new THREE.BoxGeometry(0.28, 3.9, 0.42), 0x475569, { pos: [3.15, 0.35, 0] });

    const selector = new THREE.Group();
    addPart(selector, new THREE.BoxGeometry(0.86, 0.48, 0.72), 0x8f231e, { pos: [0, 2.05, 0] });
    addPart(selector, new THREE.ConeGeometry(0.24, 0.56, 8), 0xd97706, { pos: [0, 1.56, 0], rot: [Math.PI, 0, 0] });
    root.add(selector);

    // 5 Candidate Token Columns with raw logits (responded LIVE by Temperature slider!)
    const logits = [2.4, 1.5, 0.9, 0.45, 0.1];
    const barCols = [0x059669, 0x0ea5e9, 0xd97706, 0x64748b, 0x94a3b8];
    const bars = [];
    for (let i = 0; i < 5; i++) {
      const x = -2.2 + i * 1.1;
      // Glass gauge sleeve
      addPart(root, new THREE.BoxGeometry(0.84, 2.8, 0.84), 0xffffff, {
        pos: [x, -0.05, 0],
        opacity: 0.16,
        edgeOpacity: 0.35,
      });
      // Dynamic rising piston bar
      const bar = addPart(root, new THREE.BoxGeometry(0.68, 1.0, 0.68), barCols[i], {
        pos: [x, -1.0, 0],
        emissive: barCols[i],
        emissiveIntensity: i === 0 ? 0.28 : 0.08,
      });
      bars.push({ mesh: bar, x, logit: logits[i] });
    }

    return {
      root,
      cameraPos: [0.6, 2.2, 7.8],
      target: [0, 0.25, 0],
      labels: [
        { pos: new THREE.Vector3(-2.2, 1.25, 0.5), id: '"CERDAS" (TOP)', en: '"SMART" (TOP)' },
        { pos: new THREE.Vector3(-1.1, 0.45, 0.5), id: '"CEPAT"', en: '"FAST"' },
        { pos: new THREE.Vector3(0.0, 0.05, 0.5), id: '"MODERN"', en: '"MODERN"' },
        { pos: new THREE.Vector3(1.8, 2.45, 0.2), id: 'PENGATUR TEMPERATURE', en: 'TEMPERATURE HEAD' },
      ],
      update(t, dt, ctrl) {
        const temp = Math.max(0.15, ctrl.temperature);
        const exps = bars.map((b) => Math.exp(b.logit / temp));
        const sum = exps.reduce((a, b) => a + b, 0);
        const probs = exps.map((e) => e / sum);

        bars.forEach((b, idx) => {
          const targetH = Math.max(0.22, probs[idx] * 3.15 + Math.sin(t * 2.5 * ctrl.speed + idx) * 0.04);
          b.mesh.scale.y += (targetH - b.mesh.scale.y) * Math.min(1, dt * 8);
          b.mesh.position.y = -1.45 + b.mesh.scale.y * 0.5;
        });

        // Selector sweeps and locks onto winning candidate (more exploratory when temperature is high!)
        const pickIdx = temp > 0.85 ? (Math.floor(t * 0.8 * ctrl.speed) % 3) : 0;
        const targetX = bars[pickIdx].x;
        selector.position.x += (targetX - selector.position.x) * Math.min(1, dt * 6);
      },
    };
  }

  window.AI3D_SCENES = {
    tokenizer: buildTokenizer,
    embedding: buildEmbedding,
    attention: buildAttention,
    transformer: buildTransformer,
    softmax: buildSoftmax,
  };
})();
