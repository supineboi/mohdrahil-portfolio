import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function createRenderer(canvas, label) {
  try {
    return new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'low-power',
    });
  } catch (error) {
    console.error(`Unable to initialize the Three.js ${label}.`, error);
    return null;
  }
}

export default function ThreeEffects() {
  const backgroundCanvasRef = useRef(null);
  const cursorCanvasRef = useRef(null);

  useEffect(() => {
    const backgroundCanvas = backgroundCanvasRef.current;
    if (!backgroundCanvas) return undefined;

    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const coarsePointer = window.matchMedia('(pointer: coarse)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const shouldAnimate = !reducedMotion && !coarsePointer;
    const backgroundRenderer = createRenderer(backgroundCanvas, 'background');
    if (!backgroundRenderer) return undefined;

    const cursorRenderer = finePointer && !coarsePointer
      ? createRenderer(cursorCanvasRef.current, 'cursor')
      : null;

    const backgroundScene = new THREE.Scene();
    const backgroundCamera = new THREE.PerspectiveCamera(46, 1, 0.1, 100);
    backgroundCamera.position.z = 18;

    const orbitalAssembly = new THREE.Group();
    backgroundScene.add(orbitalAssembly);
    const coreGeometry = new THREE.IcosahedronGeometry(1.95, 2);
    const coreMaterial = new THREE.MeshBasicMaterial({
      color: '#8295ff',
      wireframe: true,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
    });
    const core = new THREE.Mesh(coreGeometry, coreMaterial);
    orbitalAssembly.add(core);

    const coreGlowGeometry = new THREE.SphereGeometry(1.75, 24, 20);
    const coreGlowMaterial = new THREE.MeshBasicMaterial({
      color: '#8295ff',
      transparent: true,
      opacity: 0.045,
      depthWrite: false,
    });
    const coreGlow = new THREE.Mesh(coreGlowGeometry, coreGlowMaterial);
    coreGlow.position.z = -0.12;
    orbitalAssembly.add(coreGlow);

    const ringSpecs = [
      { radius: 2.7, tube: 0.018, color: 'cyan', rotation: [0.92, 0.24, 0.15] },
      { radius: 3.15, tube: 0.012, color: 'violet', rotation: [0.18, 1.12, 0.7] },
      { radius: 2.35, tube: 0.012, color: 'accent', rotation: [1.28, 0.52, 1.2] },
    ];
    const orbitalRings = ringSpecs.map((spec, index) => {
      const geometry = new THREE.TorusGeometry(spec.radius, spec.tube, 8, 128);
      const material = new THREE.MeshBasicMaterial({
        color: '#8fc9f5',
        transparent: true,
        opacity: index === 0 ? 0.56 : 0.42,
        depthWrite: false,
      });
      const ring = new THREE.Mesh(geometry, material);
      ring.rotation.set(...spec.rotation);
      orbitalAssembly.add(ring);
      return { ring, geometry, material, spec };
    });

    const nodeGeometry = new THREE.SphereGeometry(0.085, 14, 12);
    const nodeSpecs = [
      { radius: 3.15, speed: 0.32, phase: 0.4, tilt: 0.72, color: 'accent' },
      { radius: 2.7, speed: -0.42, phase: 2.1, tilt: 1.08, color: 'cyan' },
      { radius: 2.35, speed: 0.5, phase: 4.2, tilt: 0.45, color: 'violet' },
    ];
    const orbitalNodes = nodeSpecs.map(spec => {
      const material = new THREE.MeshBasicMaterial({
        color: '#ff7055',
        transparent: true,
        opacity: 0.95,
      });
      const node = new THREE.Mesh(nodeGeometry, material);
      const angle = spec.phase;
      node.position.set(
        Math.cos(angle) * spec.radius,
        Math.sin(angle) * spec.radius * Math.cos(spec.tilt),
        Math.sin(angle) * spec.radius * Math.sin(spec.tilt),
      );
      orbitalAssembly.add(node);
      return { node, material, spec };
    });

    const corePointGeometry = new THREE.IcosahedronGeometry(0.55, 1);
    const corePointMaterial = new THREE.MeshBasicMaterial({
      color: '#ff7055',
      wireframe: true,
      transparent: true,
      opacity: 0.85,
    });
    const corePoint = new THREE.Mesh(corePointGeometry, corePointMaterial);
    orbitalAssembly.add(corePoint);

    const particleCount = coarsePointer ? 36 : 72;
    const particleGeometry = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    const particleMaterial = new THREE.PointsMaterial({
      size: 2,
      sizeAttenuation: false,
      vertexColors: true,
      transparent: true,
      opacity: 0.36,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    backgroundScene.add(particles);

    const ornamentSpecs = [
      { x: -0.36, y: 0.25, size: 0.75, color: 'violet' },
      { x: 0.38, y: -0.24, size: 0.55, color: 'accent' },
      { x: 0.12, y: 0.37, size: 0.36, color: 'cyan' },
    ];
    const ornaments = ornamentSpecs.map(spec => {
      const geometry = new THREE.IcosahedronGeometry(spec.size, 1);
      const material = new THREE.MeshBasicMaterial({
        color: '#8295ff',
        wireframe: true,
        transparent: true,
        opacity: 0.14,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(geometry, material);
      mesh.userData.colorKey = spec.color;
      backgroundScene.add(mesh);
      return { mesh, geometry, material, spec };
    });

    let cursorScene;
    let cursorCamera;
    let cursorGroup;
    let cursorRing;
    let cursorDot;
    let cursorRingMaterial;
    let cursorDotMaterial;

    if (cursorRenderer) {
      cursorScene = new THREE.Scene();
      cursorCamera = new THREE.OrthographicCamera(0, window.innerWidth, window.innerHeight, 0, 0.1, 100);
      cursorCamera.position.z = 10;
      cursorGroup = new THREE.Group();
      cursorGroup.visible = false;
      cursorRingMaterial = new THREE.MeshBasicMaterial({
        color: '#8295ff',
        transparent: true,
        opacity: 0.9,
      });
      cursorDotMaterial = new THREE.MeshBasicMaterial({ color: '#ff7055' });
      cursorRing = new THREE.Mesh(new THREE.TorusGeometry(9, 1.2, 8, 40), cursorRingMaterial);
      cursorDot = new THREE.Mesh(new THREE.CircleGeometry(2, 16), cursorDotMaterial);
      cursorGroup.add(cursorRing, cursorDot);
      cursorGroup.position.set(-20, -20, 0);
      cursorScene.add(cursorGroup);
    }

    const palette = {
      accent: new THREE.Color('#ff7055'),
      violet: new THREE.Color('#8295ff'),
      cyan: new THREE.Color('#8fc9f5'),
    };
    const syncPalette = () => {
      for (const key of Object.keys(palette)) {
        const cssColor = getComputedStyle(document.documentElement)
          .getPropertyValue(`--accent${key === 'accent' ? '' : `-${key}`}`)
          .trim();
        if (cssColor) palette[key].set(cssColor);
      }

      const colors = particleGeometry.getAttribute('color');
      const colorKeys = ['violet', 'accent', 'cyan'];
      for (let index = 0; index < particleCount; index += 1) {
        const color = palette[colorKeys[index % colorKeys.length]];
        colors.setXYZ(index, color.r, color.g, color.b);
      }
      colors.needsUpdate = true;

      ornaments.forEach(({ mesh, spec }) => {
        mesh.material.color.copy(palette[spec.color]);
      });
      coreMaterial.color.copy(palette.violet);
      coreGlowMaterial.color.copy(palette.violet);
      corePointMaterial.color.copy(palette.accent);
      orbitalRings.forEach(({ material, spec }) => {
        material.color.copy(palette[spec.color]);
      });
      orbitalNodes.forEach(({ material, spec }) => {
        material.color.copy(palette[spec.color]);
      });
      if (cursorRingMaterial) cursorRingMaterial.color.copy(palette.violet);
      if (cursorDotMaterial) cursorDotMaterial.color.copy(palette.accent);
      if (!shouldAnimate) renderScenes();
    };

    const setCanvasSize = () => {
      const width = Math.max(window.innerWidth, 1);
      const height = Math.max(window.innerHeight, 1);
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);

      backgroundRenderer.setPixelRatio(pixelRatio);
      backgroundRenderer.setSize(width, height);
      backgroundCamera.aspect = width / height;
      backgroundCamera.updateProjectionMatrix();

      const visibleHeight = 2 * backgroundCamera.position.z
        * Math.tan(THREE.MathUtils.degToRad(backgroundCamera.fov / 2));
      const visibleWidth = visibleHeight * backgroundCamera.aspect;
      for (let index = 0; index < particleCount; index += 1) {
        particlePositions[index * 3] = (Math.random() - 0.5) * visibleWidth * 1.7;
        particlePositions[index * 3 + 1] = (Math.random() - 0.5) * visibleHeight * 1.7;
        particlePositions[index * 3 + 2] = (Math.random() - 0.5) * 8;
      }
      particleGeometry.getAttribute('position').needsUpdate = true;

      ornaments.forEach(({ mesh, spec }) => {
        mesh.position.set(visibleWidth * spec.x, visibleHeight * spec.y, -2);
      });
      const compactLayout = backgroundCamera.aspect < 0.85;
      orbitalAssembly.scale.setScalar(THREE.MathUtils.clamp(backgroundCamera.aspect * 0.95, 0.52, 1.28));
      orbitalAssembly.position.set(
        visibleWidth * (compactLayout ? 0.32 : 0.35),
        visibleHeight * (compactLayout ? -0.38 : 0.28),
        -1,
      );

      if (cursorRenderer && cursorCamera) {
        cursorRenderer.setPixelRatio(pixelRatio);
        cursorRenderer.setSize(width, height);
        cursorCamera.left = 0;
        cursorCamera.right = width;
        cursorCamera.top = height;
        cursorCamera.bottom = 0;
        cursorCamera.updateProjectionMatrix();
      }
    };

    let frameId = 0;
    const timer = new THREE.Timer();
    timer.connect(document);
    let cursorTargetScale = 1;
    const cursorTarget = new THREE.Vector2(window.innerWidth / 2, window.innerHeight / 2);
    let lastPointerX = cursorTarget.x;
    let lastPointerY = window.innerHeight - cursorTarget.y;
    let cursorIsVisible = false;

    const renderScenes = () => {
      backgroundRenderer.render(backgroundScene, backgroundCamera);
      if (cursorRenderer && cursorScene && cursorCamera) {
        cursorRenderer.render(cursorScene, cursorCamera);
      }
    };

    const setCursorFromPointer = event => {
      if (event.pointerType === 'touch' || !cursorRenderer || !cursorGroup) return;
      const targetElement = event.target instanceof Element ? event.target : null;
      document.documentElement.classList.add('has-three-cursor');

      if (targetElement?.closest('.nav-links, .menu-toggle')) {
        cursorIsVisible = false;
        cursorGroup.visible = false;
        if (!shouldAnimate) renderScenes();
        return;
      }

      lastPointerX = event.clientX;
      lastPointerY = event.clientY;
      cursorTarget.set(event.clientX, window.innerHeight - event.clientY);
      cursorIsVisible = true;
      cursorGroup.visible = true;

      cursorTargetScale = targetElement?.closest('a, button, [role="button"]') ? 1.5 : 1;

      if (!shouldAnimate) {
        cursorGroup.position.set(cursorTarget.x, cursorTarget.y, 0);
        cursorGroup.scale.setScalar(cursorTargetScale);
        renderScenes();
      }
    };

    const hideCursorOutsideWindow = event => {
      if (event.relatedTarget !== null || !cursorGroup || !cursorRenderer) return;
      cursorIsVisible = false;
      cursorGroup.visible = false;
      document.documentElement.classList.remove('has-three-cursor');
      cursorRenderer.render(cursorScene, cursorCamera);
    };

    const handleResize = () => {
      setCanvasSize();
      cursorTarget.set(lastPointerX, window.innerHeight - lastPointerY);
      if (!shouldAnimate) renderScenes();
    };

    setCanvasSize();
    syncPalette();
    renderScenes();

    const themeObserver = new MutationObserver(syncPalette);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme', 'data-palette'],
    });
    window.addEventListener('resize', handleResize);
    if (cursorRenderer) {
      window.addEventListener('pointermove', setCursorFromPointer, { passive: true });
      window.addEventListener('pointerdown', setCursorFromPointer, { passive: true });
      window.addEventListener('pointerout', hideCursorOutsideWindow);
    }

    if (shouldAnimate) {
      const animate = timestamp => {
        frameId = window.requestAnimationFrame(animate);
        timer.update(timestamp);
        const elapsed = timer.getElapsed();
        particles.rotation.y = elapsed * 0.008;
        particles.rotation.x = Math.sin(elapsed * 0.12) * 0.025;
        orbitalAssembly.rotation.x = 0.16 + Math.sin(elapsed * 0.18) * 0.12;
        orbitalAssembly.rotation.y = elapsed * 0.12;
        orbitalAssembly.rotation.z = elapsed * 0.045;

        orbitalRings.forEach(({ ring, spec }, index) => {
          ring.rotation.z = spec.rotation[2] + elapsed * (index % 2 ? -0.16 : 0.2);
        });
        orbitalNodes.forEach(({ node, spec }) => {
          const angle = elapsed * spec.speed + spec.phase;
          node.position.set(
            Math.cos(angle) * spec.radius,
            Math.sin(angle) * spec.radius * Math.cos(spec.tilt),
            Math.sin(angle) * spec.radius * Math.sin(spec.tilt),
          );
        });
        corePoint.rotation.set(elapsed * 0.3, elapsed * 0.42, elapsed * 0.18);

        ornaments.forEach(({ mesh }, index) => {
          mesh.rotation.x = elapsed * (0.08 + index * 0.025);
          mesh.rotation.y = elapsed * (0.1 + index * 0.03);
        });

        if (cursorIsVisible && cursorGroup) {
          cursorGroup.position.x += (cursorTarget.x - cursorGroup.position.x) * 0.2;
          cursorGroup.position.y += (cursorTarget.y - cursorGroup.position.y) * 0.2;
          const scale = cursorGroup.scale.x + (cursorTargetScale - cursorGroup.scale.x) * 0.18;
          cursorGroup.scale.setScalar(scale);
          cursorRing.rotation.z -= 0.012;
        }
        renderScenes();
      };
      animate();
    }

    return () => {
      window.cancelAnimationFrame(frameId);
      timer.dispose();
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', setCursorFromPointer);
      window.removeEventListener('pointerdown', setCursorFromPointer);
      window.removeEventListener('pointerout', hideCursorOutsideWindow);
      document.documentElement.classList.remove('has-three-cursor');
      themeObserver.disconnect();

      particleGeometry.dispose();
      particleMaterial.dispose();
      coreGeometry.dispose();
      coreMaterial.dispose();
      coreGlowGeometry.dispose();
      coreGlowMaterial.dispose();
      orbitalRings.forEach(({ geometry, material }) => {
        geometry.dispose();
        material.dispose();
      });
      nodeGeometry.dispose();
      orbitalNodes.forEach(({ material }) => material.dispose());
      corePointGeometry.dispose();
      corePointMaterial.dispose();
      ornaments.forEach(({ geometry, material }) => {
        geometry.dispose();
        material.dispose();
      });
      cursorRing?.geometry.dispose();
      cursorDot?.geometry.dispose();
      cursorRingMaterial?.dispose();
      cursorDotMaterial?.dispose();
      backgroundRenderer.dispose();
      cursorRenderer?.dispose();
    };
  }, []);

  return (
    <div className="three-effects" aria-hidden="true">
      <canvas ref={backgroundCanvasRef} className="three-background-canvas" />
      <canvas ref={cursorCanvasRef} className="three-cursor-canvas" />
    </div>
  );
}
