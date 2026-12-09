/* ==================================================
   SA PORTFOLIO — INTERACTIVE 3D HERO
   Three.js | Samsul Arifin
   ================================================== */

import * as THREE from
    "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

document.addEventListener("DOMContentLoaded", () => {
    const heroSection = document.querySelector(".hero");
    const container = document.querySelector(".hero-art");
    const canvas = document.getElementById("hero-3d-canvas");

    if (!container || !canvas) return;

    /* ==============================================
       01. CONFIGURATION & PREFERENCES
       ============================================== */

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");

    let reduceMotion = motionQuery.matches;
    const desktopPointer = pointerQuery.matches;

    /* ==============================================
       02. PROCEDURAL TEXTURES (STUDIO ENV + BOKEH)
       ============================================== */

    const createStudioEnvTexture = () => {
        const envCanvas = document.createElement("canvas");
        envCanvas.width = 256;
        envCanvas.height = 128;
        const ctx = envCanvas.getContext("2d");

        const skyGrad = ctx.createLinearGradient(0, 0, 0, envCanvas.height);
        skyGrad.addColorStop(0, "#eff6ff");
        skyGrad.addColorStop(0.35, "#93c5fd");
        skyGrad.addColorStop(0.6, "#ffffff");
        skyGrad.addColorStop(1, "#dbeafe");
        ctx.fillStyle = skyGrad;
        ctx.fillRect(0, 0, envCanvas.width, envCanvas.height);

        const keyLight = ctx.createRadialGradient(68, 34, 4, 68, 34, 60);
        keyLight.addColorStop(0, "rgba(255, 255, 255, 0.95)");
        keyLight.addColorStop(0.45, "rgba(96, 165, 250, 0.55)");
        keyLight.addColorStop(1, "rgba(96, 165, 250, 0)");
        ctx.fillStyle = keyLight;
        ctx.fillRect(0, 0, envCanvas.width, envCanvas.height);

        const warmFill = ctx.createRadialGradient(198, 86, 4, 198, 86, 56);
        warmFill.addColorStop(0, "rgba(255, 224, 130, 0.85)");
        warmFill.addColorStop(0.5, "rgba(56, 189, 248, 0.35)");
        warmFill.addColorStop(1, "rgba(56, 189, 248, 0)");
        ctx.fillStyle = warmFill;
        ctx.fillRect(0, 0, envCanvas.width, envCanvas.height);

        const texture = new THREE.CanvasTexture(envCanvas);
        texture.mapping = THREE.EquirectangularReflectionMapping;
        texture.colorSpace = THREE.SRGBColorSpace;
        return texture;
    };

    const createParticleSprite = () => {
        const spriteCanvas = document.createElement("canvas");
        spriteCanvas.width = 64;
        spriteCanvas.height = 64;
        const ctx = spriteCanvas.getContext("2d");

        const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
        grad.addColorStop(0, "rgba(255, 255, 255, 1)");
        grad.addColorStop(0.3, "rgba(255, 255, 255, 0.85)");
        grad.addColorStop(0.65, "rgba(255, 255, 255, 0.25)");
        grad.addColorStop(1, "rgba(255, 255, 255, 0)");

        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 64, 64);

        const texture = new THREE.CanvasTexture(spriteCanvas);
        texture.colorSpace = THREE.SRGBColorSpace;
        return texture;
    };

    /* ==============================================
       03. RENDERER, SCENE & CAMERA
       ============================================== */

    let renderer;
    try {
        renderer = new THREE.WebGLRenderer({
            canvas,
            alpha: true,
            antialias: true,
            powerPreference: "high-performance"
        });
    } catch {
        return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0, 7.0);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    pmremGenerator.compileEquirectangularShader();
    const envSourceTex = createStudioEnvTexture();
    const envRenderTarget = pmremGenerator.fromEquirectangular(envSourceTex);
    scene.environment = envRenderTarget.texture;
    envSourceTex.dispose();
    pmremGenerator.dispose();

    const disposables = [];
    const track = item => {
        disposables.push(item);
        return item;
    };

    /* ==============================================
       04. LIGHTING
       ============================================== */

    const hemiLight = new THREE.HemisphereLight(0xeff6ff, 0x93c5fd, 1.35);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);

    const blueLight = new THREE.PointLight(0x2563eb, 18, 14, 1.5);
    blueLight.position.set(3, 2.5, 4);
    scene.add(blueLight);

    const cyanLight = new THREE.PointLight(0x38bdf8, 14, 14, 1.5);
    cyanLight.position.set(-3, -2, 3.5);
    scene.add(cyanLight);

    const goldLight = new THREE.PointLight(0xffd166, 8, 12, 1.5);
    goldLight.position.set(2.5, -2.5, 2.5);
    scene.add(goldLight);

    /* ==============================================
       05. MAIN 3D ORBITAL ARCHITECTURE
       ============================================== */

    const mainGroup = new THREE.Group();
    scene.add(mainGroup);

    // Ring 1 — Primary Cobalt Gyroscope
    const ring1Geom = track(new THREE.TorusGeometry(1.64, 0.022, 16, 180));
    const ring1Mat = track(
        new THREE.MeshPhysicalMaterial({
            color: 0x2563eb,
            metalness: 0.45,
            roughness: 0.18,
            clearcoat: 1,
            clearcoatRoughness: 0.1,
            emissive: 0x1d4ed8,
            emissiveIntensity: 0.25
        })
    );
    const ring1Pivot = new THREE.Group();
    ring1Pivot.rotation.set(1.12, 0.42, -0.25);
    const ring1 = new THREE.Mesh(ring1Geom, ring1Mat);
    ring1Pivot.add(ring1);
    mainGroup.add(ring1Pivot);

    // Ring 2 — Cyan Counter-Orbit
    const ring2Geom = track(new THREE.TorusGeometry(1.88, 0.016, 16, 180));
    const ring2Mat = track(
        new THREE.MeshPhysicalMaterial({
            color: 0x38bdf8,
            metalness: 0.35,
            roughness: 0.15,
            clearcoat: 1,
            transparent: true,
            opacity: 0.85,
            emissive: 0x0284c7,
            emissiveIntensity: 0.35
        })
    );
    const ring2Pivot = new THREE.Group();
    ring2Pivot.rotation.set(0.55, -0.92, 0.35);
    const ring2 = new THREE.Mesh(ring2Geom, ring2Mat);
    ring2Pivot.add(ring2);
    mainGroup.add(ring2Pivot);

    // Ring 3 — Warm Gold Open Arc
    const ring3Geom = track(
        new THREE.TorusGeometry(1.48, 0.014, 14, 150, Math.PI * 1.35)
    );
    const ring3Mat = track(
        new THREE.MeshPhysicalMaterial({
            color: 0xffd166,
            metalness: 0.55,
            roughness: 0.2,
            clearcoat: 0.9,
            emissive: 0xf59e0b,
            emissiveIntensity: 0.25
        })
    );
    const ring3Pivot = new THREE.Group();
    ring3Pivot.rotation.set(-0.75, 0.65, 0.8);
    const ring3 = new THREE.Mesh(ring3Geom, ring3Mat);
    ring3Pivot.add(ring3);
    mainGroup.add(ring3Pivot);

    // Glowing Orbital Beads riding along rings
    const beadGeom = track(new THREE.SphereGeometry(0.052, 20, 20));
    const blueBeadMat = track(
        new THREE.MeshStandardMaterial({
            color: 0x60a5fa,
            emissive: 0x2563eb,
            emissiveIntensity: 1.1,
            roughness: 0.2,
            metalness: 0.2
        })
    );
    const cyanBeadMat = track(
        new THREE.MeshStandardMaterial({
            color: 0xbae6fd,
            emissive: 0x06b6d4,
            emissiveIntensity: 1.2,
            roughness: 0.2,
            metalness: 0.2
        })
    );
    const goldBeadMat = track(
        new THREE.MeshStandardMaterial({
            color: 0xfef08a,
            emissive: 0xf59e0b,
            emissiveIntensity: 1.0,
            roughness: 0.25,
            metalness: 0.3
        })
    );

    const bead1 = new THREE.Mesh(beadGeom, blueBeadMat);
    bead1.position.set(1.64, 0, 0);
    ring1.add(bead1);

    const bead2 = new THREE.Mesh(beadGeom, cyanBeadMat);
    bead2.position.set(-1.88, 0, 0);
    ring2.add(bead2);

    const bead3 = new THREE.Mesh(beadGeom, goldBeadMat);
    bead3.position.set(1.48, 0, 0);
    ring3.add(bead3);

    /* ==============================================
       06. VISIBLE 3D GEOMETRIC SATELLITES
       ============================================== */

    // Satellite 1 — Glossy TorusKnot Gem (top-left orbital zone)
    const knotSatPivot = new THREE.Group();
    const knotSatGeom = track(
        new THREE.TorusKnotGeometry(0.17, 0.05, 128, 20, 2, 3)
    );
    const knotSatMat = track(
        new THREE.MeshPhysicalMaterial({
            color: 0x3b82f6,
            metalness: 0.55,
            roughness: 0.14,
            clearcoat: 1,
            clearcoatRoughness: 0.08,
            emissive: 0x1e40af,
            emissiveIntensity: 0.32
        })
    );
    const knotSat = new THREE.Mesh(knotSatGeom, knotSatMat);
    knotSat.position.set(-1.46, 1.24, 0.45);
    knotSatPivot.add(knotSat);
    mainGroup.add(knotSatPivot);

    // Satellite 2 — Crystal Octahedron + Wireframe Edge (bottom-left zone)
    const crystalPivot = new THREE.Group();
    const crystalGeom = track(new THREE.OctahedronGeometry(0.19, 0));
    const crystalMat = track(
        new THREE.MeshPhysicalMaterial({
            color: 0x38bdf8,
            metalness: 0.25,
            roughness: 0.1,
            clearcoat: 1,
            transparent: true,
            opacity: 0.85,
            emissive: 0x0284c7,
            emissiveIntensity: 0.35
        })
    );
    const crystalMesh = new THREE.Mesh(crystalGeom, crystalMat);
    const crystalEdgesGeom = track(new THREE.EdgesGeometry(crystalGeom));
    const crystalEdgesMat = track(
        new THREE.LineBasicMaterial({
            color: 0xe0f2fe,
            transparent: true,
            opacity: 0.9
        })
    );
    crystalMesh.add(new THREE.LineSegments(crystalEdgesGeom, crystalEdgesMat));
    crystalMesh.position.set(-1.42, -1.16, 0.52);
    crystalPivot.add(crystalMesh);
    mainGroup.add(crystalPivot);

    // Satellite 3 — Dual-Layer Icosahedron Tech Node (top-right zone)
    const techNodePivot = new THREE.Group();
    const techOuterGeom = track(new THREE.IcosahedronGeometry(0.18, 1));
    const techOuterMat = track(
        new THREE.MeshStandardMaterial({
            color: 0x6366f1,
            metalness: 0.5,
            roughness: 0.2,
            wireframe: true,
            emissive: 0x4338ca,
            emissiveIntensity: 0.45
        })
    );
    const techInnerGeom = track(new THREE.SphereGeometry(0.085, 20, 20));
    const techInnerMat = track(
        new THREE.MeshStandardMaterial({
            color: 0xffd166,
            emissive: 0xf59e0b,
            emissiveIntensity: 0.75,
            metalness: 0.3,
            roughness: 0.2
        })
    );
    const techNode = new THREE.Group();
    techNode.add(
        new THREE.Mesh(techOuterGeom, techOuterMat),
        new THREE.Mesh(techInnerGeom, techInnerMat)
    );
    techNode.position.set(1.46, 1.18, 0.42);
    techNodePivot.add(techNode);
    mainGroup.add(techNodePivot);

    /* ==============================================
       07. LUMINOUS SOFT BOKEH PARTICLES
       ============================================== */

    const particleCount = 360;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);

    const palette = [
        new THREE.Color(0x2563eb),
        new THREE.Color(0x38bdf8),
        new THREE.Color(0x818cf8),
        new THREE.Color(0xffd166)
    ];

    for (let i = 0; i < particleCount; i++) {
        const radius = 1.55 + Math.random() * 0.85;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);

        particlePositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
        particlePositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
        particlePositions[i * 3 + 2] = radius * Math.cos(phi) * 0.7;

        const color =
            i % 9 === 0
                ? palette[3]
                : palette[i % 3];

        particleColors[i * 3] = color.r;
        particleColors[i * 3 + 1] = color.g;
        particleColors[i * 3 + 2] = color.b;
    }

    const particleGeometry = track(new THREE.BufferGeometry());
    particleGeometry.setAttribute(
        "position",
        new THREE.BufferAttribute(particlePositions, 3)
    );
    particleGeometry.setAttribute(
        "color",
        new THREE.BufferAttribute(particleColors, 3)
    );

    const particleSprite = track(createParticleSprite());
    const particleMaterial = track(
        new THREE.PointsMaterial({
            size: 0.075,
            map: particleSprite,
            vertexColors: true,
            transparent: true,
            opacity: 0.85,
            depthWrite: false,
            alphaTest: 0.005,
            sizeAttenuation: true
        })
    );

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    mainGroup.add(particles);

    // Dynamic-looking Constellation Lines connecting hub particles
    const hubCount = 60;
    const linePositions = [];
    for (let i = 0; i < hubCount; i++) {
        const ax = particlePositions[i * 3];
        const ay = particlePositions[i * 3 + 1];
        const az = particlePositions[i * 3 + 2];
        for (let j = i + 1; j < hubCount; j++) {
            const bx = particlePositions[j * 3];
            const by = particlePositions[j * 3 + 1];
            const bz = particlePositions[j * 3 + 2];
            const distSq = (ax - bx) ** 2 + (ay - by) ** 2 + (az - bz) ** 2;
            if (distSq < 0.92) {
                linePositions.push(ax, ay, az, bx, by, bz);
            }
        }
    }

    const constellationGeom = track(new THREE.BufferGeometry());
    constellationGeom.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(linePositions, 3)
    );
    const constellationMat = track(
        new THREE.LineBasicMaterial({
            color: 0x60a5fa,
            transparent: true,
            opacity: 0.22,
            depthWrite: false
        })
    );
    const constellationLines = new THREE.LineSegments(
        constellationGeom,
        constellationMat
    );
    particles.add(constellationLines);

    /* ==============================================
       07B. SATELLITE RAYCASTING (HOVER & CLICK BURST)
       ============================================== */

    const tooltip = document.getElementById("hero-3d-tooltip");
    const raycaster = new THREE.Raycaster();
    const pointerNDC = new THREE.Vector2(-10, -10);

    knotSat.userData = {
        label: "Torus Core · UI & Motion",
        spinBurst: 0,
        scaleBoost: 0
    };
    crystalMesh.userData = {
        label: "Crystal Node · API & Data",
        spinBurst: 0,
        scaleBoost: 0
    };
    techNode.userData = {
        label: "Tech Mesh · Problem Solving",
        spinBurst: 0,
        scaleBoost: 0
    };

    const satellites = [knotSat, crystalMesh, techNode];
    let hoveredSatellite = null;

    const findSatelliteRoot = object => {
        let current = object;
        while (current) {
            if (satellites.includes(current)) return current;
            current = current.parent;
        }
        return null;
    };

    const updateSatelliteHover = clientX => {
        const rect = canvas.getBoundingClientRect();
        if (!rect.width || !rect.height || reduceMotion) return;

        // Ignore hover if pointer is outside canvas
        raycaster.setFromCamera(pointerNDC, camera);
        const hits = raycaster.intersectObjects(satellites, true);
        const hitRoot = hits.length ? findSatelliteRoot(hits[0].object) : null;

        if (hitRoot !== hoveredSatellite) {
            hoveredSatellite = hitRoot;
            if (tooltip) {
                if (hoveredSatellite) {
                    tooltip.textContent = hoveredSatellite.userData.label;
                    tooltip.classList.add("is-visible");
                } else {
                    tooltip.classList.remove("is-visible");
                }
            }
        }
    };

    const handleCanvasClick = event => {
        if (reduceMotion) return;
        const rect = canvas.getBoundingClientRect();
        if (!rect.width || !rect.height) return;

        pointerNDC.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        pointerNDC.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

        raycaster.setFromCamera(pointerNDC, camera);
        const hits = raycaster.intersectObjects(satellites, true);
        const hitRoot = hits.length ? findSatelliteRoot(hits[0].object) : null;

        if (hitRoot) {
            hitRoot.userData.spinBurst = 8.5;
            hitRoot.userData.scaleBoost = 0.42;
            pointerEnergy = Math.min(pointerEnergy + 1.1, 2.2);
            if (tooltip) {
                tooltip.textContent = hitRoot.userData.label;
                tooltip.classList.add("is-visible");
            }
        }
    };

    canvas.addEventListener("click", handleCanvasClick);

    /* ==============================================
       08. POINTER PARALLAX (3D SCENE + CARD STAGE)
       ============================================== */

    let targetRotX = 0;
    let targetRotY = 0;
    let targetPosX = 0;
    let targetPosY = 0;

    let currentRotX = 0;
    let currentRotY = 0;
    let currentPosX = 0;
    let currentPosY = 0;

    let lastPointerX = null;
    let lastPointerY = null;
    let pointerEnergy = 0;
    let scrollFactor = 0;

    const interactiveRoot = heroSection || container;

    const resetPointerTargets = () => {
        targetRotX = 0;
        targetRotY = 0;
        targetPosX = 0;
        targetPosY = 0;
        lastPointerX = null;
        lastPointerY = null;
        hoveredSatellite = null;
        tooltip?.classList.remove("is-visible");
    };

    const handlePointerMove = event => {
        if (!desktopPointer || reduceMotion) return;

        const canvasRect = canvas.getBoundingClientRect();
        if (canvasRect.width && canvasRect.height) {
            pointerNDC.x = ((event.clientX - canvasRect.left) / canvasRect.width) * 2 - 1;
            pointerNDC.y = -((event.clientY - canvasRect.top) / canvasRect.height) * 2 + 1;
            updateSatelliteHover(event.clientX);
        }

        const rect = container.getBoundingClientRect();
        if (!rect.width || !rect.height) return;

        if (lastPointerX !== null && lastPointerY !== null) {
            const dx = event.clientX - lastPointerX;
            const dy = event.clientY - lastPointerY;
            const speed = Math.min(Math.hypot(dx, dy) / 40, 1.5);
            pointerEnergy = Math.min(pointerEnergy + speed * 0.35, 1.8);
        }
        lastPointerX = event.clientX;
        lastPointerY = event.clientY;

        const nx = (event.clientX - (rect.left + rect.width / 2)) / (rect.width * 0.85);
        const ny = (event.clientY - (rect.top + rect.height / 2)) / (rect.height * 0.85);

        const clampedX = Math.max(-1, Math.min(1, nx));
        const clampedY = Math.max(-1, Math.min(1, ny));

        targetRotY = clampedX * 0.42;
        targetRotX = clampedY * 0.3;
        targetPosX = clampedX * 0.16;
        targetPosY = -clampedY * 0.16;
    };

    const handleScroll = () => {
        if (reduceMotion) {
            scrollFactor = 0;
            return;
        }
        const heroHeight = heroSection ? heroSection.offsetHeight : 700;
        scrollFactor = Math.min(Math.max(window.scrollY / Math.max(heroHeight, 1), 0), 1.2);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    if (desktopPointer) {
        interactiveRoot.addEventListener("pointermove", handlePointerMove, {
            passive: true
        });
        interactiveRoot.addEventListener("pointerleave", resetPointerTargets);
    }

    const syncCardStageParallax = (rx, ry, px, py) => {
        if (reduceMotion) {
            container.style.setProperty("--hero-rx", "0deg");
            container.style.setProperty("--hero-ry", "0deg");
            container.style.setProperty("--hero-px", "0px");
            container.style.setProperty("--hero-py", "0px");
            return;
        }

        container.style.setProperty("--hero-rx", `${(-rx * 13).toFixed(2)}deg`);
        container.style.setProperty("--hero-ry", `${(ry * 16).toFixed(2)}deg`);
        container.style.setProperty("--hero-px", `${(px * 45).toFixed(2)}px`);
        container.style.setProperty("--hero-py", `${(-py * 45).toFixed(2)}px`);
    };

    /* ==============================================
       09. RESPONSIVE RESIZE
       ============================================== */

    const resizeScene = () => {
        const width = canvas.clientWidth || container.clientWidth;
        const height = canvas.clientHeight || container.clientHeight;

        if (!width || !height) return;

        camera.aspect = width / height;

        if (width < 390) {
            camera.position.z = 8.7;
        } else if (width < 540) {
            camera.position.z = 7.9;
        } else if (width < 720) {
            camera.position.z = 7.4;
        } else {
            camera.position.z = 7.0;
        }

        camera.updateProjectionMatrix();
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(width, height, false);

        if (reduceMotion || !isRunning) {
            renderer.render(scene, camera);
        }
    };

    const resizeObserver = new ResizeObserver(resizeScene);
    resizeObserver.observe(canvas);
    resizeObserver.observe(container);

    /* ==============================================
       10. FRAME-RATE INDEPENDENT ANIMATION LOOP
       ============================================== */

    const clock = new THREE.Clock();
    let animationFrame = null;
    let isVisible = true;
    let isRunning = false;
    let elapsed = 0;

    const renderStatic = () => {
        mainGroup.scale.setScalar(1);
        syncCardStageParallax(0, 0, 0, 0);
        renderer.render(scene, camera);
    };

    if (!reduceMotion) {
        mainGroup.scale.setScalar(0.78);
    }

    const animate = () => {
        if (!isRunning || !isVisible || document.hidden) {
            isRunning = false;
            return;
        }

        animationFrame = requestAnimationFrame(animate);

        const delta = Math.min(clock.getDelta(), 0.05);
        elapsed += delta;

        if (!reduceMotion) {
            const damp = 1 - Math.exp(-5.5 * delta);
            const scaleDamp = 1 - Math.exp(-4.2 * delta);

            const nextScale = mainGroup.scale.x + (1 - mainGroup.scale.x) * scaleDamp;
            mainGroup.scale.setScalar(nextScale);

            pointerEnergy *= Math.exp(-2.8 * delta);
            const speedBoost = 1 + pointerEnergy;

            currentRotX += (targetRotX - currentRotX) * damp;
            currentRotY += (targetRotY - currentRotY) * damp;
            currentPosX += (targetPosX - currentPosX) * damp;
            currentPosY += (targetPosY - currentPosY) * damp;

            const floatOffset = Math.sin(elapsed * 0.95) * 0.05;

            mainGroup.rotation.x =
                currentRotX + Math.sin(elapsed * 0.45) * 0.035 + scrollFactor * 0.18;
            mainGroup.rotation.y =
                currentRotY + Math.cos(elapsed * 0.35) * 0.045 + scrollFactor * 0.28;
            mainGroup.position.x = currentPosX;
            mainGroup.position.y = currentPosY + floatOffset - scrollFactor * 0.25;

            // Rings orbital spin with pointer velocity boost
            ring1.rotation.z += delta * 0.34 * speedBoost;
            ring2.rotation.z -= delta * 0.26 * speedBoost;
            ring3.rotation.z += delta * 0.2 * speedBoost;

            // Subtle gyro precession
            ring1Pivot.rotation.x = 1.12 + Math.sin(elapsed * 0.42) * 0.075;
            ring2Pivot.rotation.y = -0.92 + Math.cos(elapsed * 0.38) * 0.075;

            // Pulsing energy beads & inner tech core
            blueBeadMat.emissiveIntensity = 1.0 + Math.sin(elapsed * 2.4) * 0.35;
            cyanBeadMat.emissiveIntensity = 1.1 + Math.cos(elapsed * 2.1) * 0.35;
            goldBeadMat.emissiveIntensity = 0.95 + Math.sin(elapsed * 1.9 + 1) * 0.3;
            techInnerMat.emissiveIntensity = 0.75 + Math.sin(elapsed * 2.6) * 0.25;

            // Satellites self-spin + gentle floating bob + hover/click impulse
            satellites.forEach(sat => {
                const isHovered = sat === hoveredSatellite;
                const targetScale = 1 + (isHovered ? 0.26 : 0) + sat.userData.scaleBoost;
                const nextSatScale = sat.scale.x + (targetScale - sat.scale.x) * (1 - Math.exp(-9 * delta));
                sat.scale.setScalar(nextSatScale);
                sat.userData.scaleBoost *= Math.exp(-5.5 * delta);
                sat.userData.spinBurst *= Math.exp(-3.4 * delta);
            });

            knotSat.rotation.x += delta * (0.58 + knotSat.userData.spinBurst * 0.5);
            knotSat.rotation.y += delta * (0.75 + knotSat.userData.spinBurst);
            knotSat.position.y = 1.24 + Math.sin(elapsed * 1.15) * 0.09;

            crystalMesh.rotation.y -= delta * (0.68 + crystalMesh.userData.spinBurst);
            crystalMesh.rotation.z += delta * (0.38 + crystalMesh.userData.spinBurst * 0.4);
            crystalMesh.position.y = -1.16 + Math.cos(elapsed * 1.05) * 0.09;

            techNode.rotation.x += delta * (0.48 + techNode.userData.spinBurst * 0.45);
            techNode.rotation.y -= delta * (0.62 + techNode.userData.spinBurst);
            techNode.position.y = 1.18 + Math.sin(elapsed * 1.2 + 1.4) * 0.085;

            // Slow constellation rotation
            particles.rotation.y += delta * 0.07 * speedBoost;
            particles.rotation.x = Math.sin(elapsed * 0.22) * 0.07;
            constellationMat.opacity = 0.18 + Math.sin(elapsed * 1.4) * 0.05;

            syncCardStageParallax(currentRotX, currentRotY, currentPosX, currentPosY);
        }

        renderer.render(scene, camera);
    };

    const startAnimation = () => {
        if (isRunning || !isVisible || document.hidden) return;

        if (reduceMotion) {
            renderStatic();
            return;
        }

        isRunning = true;
        clock.getDelta();
        animate();
    };

    const stopAnimation = () => {
        isRunning = false;
        if (animationFrame !== null) {
            cancelAnimationFrame(animationFrame);
            animationFrame = null;
        }
    };

    /* ==============================================
       11. VISIBILITY, CONTEXT LOSS & CLEANUP
       ============================================== */

    const visibilityObserver = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                isVisible = entry.isIntersecting;
                if (isVisible) {
                    startAnimation();
                } else {
                    stopAnimation();
                }
            });
        },
        { threshold: 0 }
    );

    visibilityObserver.observe(container);

    const handleVisibilityChange = () => {
        if (document.hidden) {
            stopAnimation();
        } else {
            startAnimation();
        }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    const handleMotionChange = event => {
        reduceMotion = event.matches;
        if (reduceMotion) {
            stopAnimation();
            renderStatic();
        } else {
            startAnimation();
        }
    };

    if (typeof motionQuery.addEventListener === "function") {
        motionQuery.addEventListener("change", handleMotionChange);
    }

    const handleContextLost = event => {
        event.preventDefault();
        stopAnimation();
    };

    const handleContextRestored = () => {
        resizeScene();
        startAnimation();
    };

    canvas.addEventListener("webglcontextlost", handleContextLost);
    canvas.addEventListener("webglcontextrestored", handleContextRestored);

    resizeScene();
    renderStatic();
    startAnimation();

    window.addEventListener(
        "pagehide",
        () => {
            stopAnimation();
            visibilityObserver.disconnect();
            resizeObserver.disconnect();
            window.removeEventListener("scroll", handleScroll);
            document.removeEventListener("visibilitychange", handleVisibilityChange);

            if (desktopPointer) {
                interactiveRoot.removeEventListener("pointermove", handlePointerMove);
                interactiveRoot.removeEventListener("pointerleave", resetPointerTargets);
            }

            if (typeof motionQuery.removeEventListener === "function") {
                motionQuery.removeEventListener("change", handleMotionChange);
            }

            canvas.removeEventListener("click", handleCanvasClick);
            canvas.removeEventListener("webglcontextlost", handleContextLost);
            canvas.removeEventListener("webglcontextrestored", handleContextRestored);

            disposables.forEach(item => {
                if (item && typeof item.dispose === "function") {
                    item.dispose();
                }
            });

            envRenderTarget.dispose();
            renderer.dispose();
        },
        { once: true }
    );

    /* ==============================================
       12. CONTACT BOX AMBIENT 3D WAVE FIELD
       ============================================== */

    const initContact3D = () => {
        const contactBox = document.querySelector(".contact-box");
        const contactCanvas = document.getElementById("contact-3d-canvas");
        if (!contactBox || !contactCanvas) return;

        let contactRenderer;
        try {
            contactRenderer = new THREE.WebGLRenderer({
                canvas: contactCanvas,
                alpha: true,
                antialias: true,
                powerPreference: "low-power"
            });
        } catch {
            return;
        }

        contactRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
        contactRenderer.outputColorSpace = THREE.SRGBColorSpace;

        const cScene = new THREE.Scene();
        const cCamera = new THREE.PerspectiveCamera(45, 1, 0.1, 50);
        cCamera.position.set(0, 1.4, 5.2);
        cCamera.lookAt(0, 0, 0);

        const cols = 22;
        const rows = 11;
        const count = cols * rows;
        const positions = new Float32Array(count * 3);
        const colors = new Float32Array(count * 3);

        const blue = new THREE.Color(0x60a5fa);
        const cyan = new THREE.Color(0x38bdf8);
        const gold = new THREE.Color(0xffd166);

        let idx = 0;
        for (let ix = 0; ix < cols; ix++) {
            for (let iz = 0; iz < rows; iz++) {
                const x = (ix - cols / 2) * 0.48;
                const z = (iz - rows / 2) * 0.45;
                positions[idx * 3] = x;
                positions[idx * 3 + 1] = 0;
                positions[idx * 3 + 2] = z;

                const c = idx % 11 === 0 ? gold : idx % 2 === 0 ? cyan : blue;
                colors[idx * 3] = c.r;
                colors[idx * 3 + 1] = c.g;
                colors[idx * 3 + 2] = c.b;
                idx++;
            }
        }

        const waveGeom = new THREE.BufferGeometry();
        waveGeom.setAttribute("position", new THREE.BufferAttribute(positions, 3));
        waveGeom.setAttribute("color", new THREE.BufferAttribute(colors, 3));

        const spriteTex = createParticleSprite();
        const waveMat = new THREE.PointsMaterial({
            size: 0.085,
            map: spriteTex,
            vertexColors: true,
            transparent: true,
            opacity: 0.72,
            depthWrite: false,
            sizeAttenuation: true
        });

        const wavePoints = new THREE.Points(waveGeom, waveMat);
        wavePoints.position.y = -0.7;
        cScene.add(wavePoints);

        let cVisible = false;
        let cRunning = false;
        let cFrame = null;
        let cElapsed = 0;
        let cTargetX = 0;
        let cTargetY = 0;
        const cClock = new THREE.Clock();

        const resizeContact = () => {
            const w = contactBox.clientWidth;
            const h = contactBox.clientHeight;
            if (!w || !h) return;
            cCamera.aspect = w / h;
            cCamera.updateProjectionMatrix();
            contactRenderer.setSize(w, h, false);
            contactRenderer.render(cScene, cCamera);
        };

        const cResizeObs = new ResizeObserver(resizeContact);
        cResizeObs.observe(contactBox);

        const onContactPointer = event => {
            if (!desktopPointer || reduceMotion) return;
            const r = contactBox.getBoundingClientRect();
            if (!r.width || !r.height) return;
            cTargetX = ((event.clientX - r.left) / r.width - 0.5) * 0.25;
            cTargetY = ((event.clientY - r.top) / r.height - 0.5) * 0.16;
        };

        const resetContactPointer = () => {
            cTargetX = 0;
            cTargetY = 0;
        };

        if (desktopPointer) {
            contactBox.addEventListener("pointermove", onContactPointer, { passive: true });
            contactBox.addEventListener("pointerleave", resetContactPointer);
        }

        const animateContact = () => {
            if (!cRunning || !cVisible || document.hidden) {
                cRunning = false;
                return;
            }
            cFrame = requestAnimationFrame(animateContact);

            const dt = Math.min(cClock.getDelta(), 0.05);
            cElapsed += dt;

            if (!reduceMotion) {
                const posAttr = waveGeom.attributes.position;
                let p = 0;
                for (let ix = 0; ix < cols; ix++) {
                    for (let iz = 0; iz < rows; iz++) {
                        const y =
                            Math.sin((ix + cElapsed * 1.4) * 0.42) * 0.2 +
                            Math.cos((iz + cElapsed * 1.1) * 0.5) * 0.16;
                        posAttr.setY(p, y);
                        p++;
                    }
                }
                posAttr.needsUpdate = true;

                wavePoints.rotation.y += (cTargetX - wavePoints.rotation.y) * 0.06;
                wavePoints.rotation.x += (cTargetY - wavePoints.rotation.x) * 0.06;
            }

            contactRenderer.render(cScene, cCamera);
        };

        const startContact = () => {
            if (cRunning || !cVisible || document.hidden) return;
            if (reduceMotion) {
                contactRenderer.render(cScene, cCamera);
                return;
            }
            cRunning = true;
            cClock.getDelta();
            animateContact();
        };

        const stopContact = () => {
            cRunning = false;
            if (cFrame !== null) {
                cancelAnimationFrame(cFrame);
                cFrame = null;
            }
        };

        const cVisObs = new IntersectionObserver(
            entries => {
                entries.forEach(entry => {
                    cVisible = entry.isIntersecting;
                    if (cVisible) startContact();
                    else stopContact();
                });
            },
            { threshold: 0 }
        );
        cVisObs.observe(contactBox);

        resizeContact();

        window.addEventListener(
            "pagehide",
            () => {
                stopContact();
                cVisObs.disconnect();
                cResizeObs.disconnect();
                if (desktopPointer) {
                    contactBox.removeEventListener("pointermove", onContactPointer);
                    contactBox.removeEventListener("pointerleave", resetContactPointer);
                }
                waveGeom.dispose();
                waveMat.dispose();
                spriteTex.dispose();
                contactRenderer.dispose();
            },
            { once: true }
        );
    };

    initContact3D();
});
