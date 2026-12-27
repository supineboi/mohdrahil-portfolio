import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import ProjectCard from './ProjectCard';

function createRenderer(canvas) {
  try {
    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'low-power',
    });
    renderer.setClearColor(0x000000, 0);
    return renderer;
  } catch (error) {
    console.error('Unable to initialize the Three.js project carousel.', error);
    return null;
  }
}

function ProjectCarousel({ projects }) {
  const trackRef = useRef(null);
  const stickyRef = useRef(null);
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const progressRef = useRef(null);
  const [carouselReady, setCarouselReady] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (window.innerWidth <= 900 || reducedMotion || projects.length < 2) return undefined;

    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return undefined;

    const renderer = createRenderer(canvas);
    if (!renderer) return undefined;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 2.5, 12.5);
    camera.lookAt(0, 0, 0);

    const carousel = new THREE.Group();
    carousel.rotation.x = 0.08;
    scene.add(carousel);

    const accentColor = new THREE.Color('#78a5ff');
    const violetColor = new THREE.Color('#b39aff');
    const cyanColor = new THREE.Color('#64d6e8');
    const railGeometry = new THREE.TorusGeometry(4.25, 0.025, 8, 144);
    const railMaterial = new THREE.MeshBasicMaterial({
      color: '#b39aff',
      transparent: true,
      opacity: 0.66,
      depthWrite: false,
    });
    const rail = new THREE.Mesh(railGeometry, railMaterial);
    rail.rotation.x = Math.PI / 2;
    carousel.add(rail);

    const orbitGeometry = new THREE.TorusGeometry(2.45, 0.012, 6, 120);
    const orbitMaterial = new THREE.MeshBasicMaterial({
      color: '#64d6e8',
      transparent: true,
      opacity: 0.44,
      depthWrite: false,
    });
    const orbit = new THREE.Mesh(orbitGeometry, orbitMaterial);
    orbit.rotation.set(0.9, 0.2, 0.4);
    carousel.add(orbit);

    const coreGeometry = new THREE.IcosahedronGeometry(0.85, 1);
    const coreMaterial = new THREE.MeshBasicMaterial({
      color: '#78a5ff',
      wireframe: true,
      transparent: true,
      opacity: 0.48,
      depthWrite: false,
    });
    const core = new THREE.Mesh(coreGeometry, coreMaterial);
    carousel.add(core);

    const panelRadius = 4;
    const panelGeometry = new THREE.BoxGeometry(8, 5.25, 0.08);
    const panelEdgesGeometry = new THREE.EdgesGeometry(panelGeometry);
    const panelMaterials = [];
    const panelEdgeMaterials = [];
    const panelMeshes = projects.map((project, index) => {
      const angle = (index / projects.length) * Math.PI * 2;
      const material = new THREE.MeshBasicMaterial({
        color: index % 2 ? '#b39aff' : '#78a5ff',
        transparent: true,
        opacity: 0.075,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const edgeMaterial = new THREE.LineBasicMaterial({
        color: index % 2 ? '#b39aff' : '#78a5ff',
        transparent: true,
        opacity: 0.65,
      });
      const panel = new THREE.Mesh(panelGeometry, material);
      panel.position.set(Math.sin(angle) * panelRadius, 0, Math.cos(angle) * panelRadius);
      panel.rotation.y = angle;
      panel.add(new THREE.LineSegments(panelEdgesGeometry, edgeMaterial));
      carousel.add(panel);
      panelMaterials.push(material);
      panelEdgeMaterials.push(edgeMaterial);
      return { project, panel, angle };
    });

    const nodeGeometry = new THREE.SphereGeometry(0.095, 14, 12);
    const nodeMaterials = [];
    const nodes = panelMeshes.map(({ angle }, index) => {
      const material = new THREE.MeshBasicMaterial({
        color: index % 2 ? '#64d6e8' : '#ff8cc4',
        transparent: true,
        opacity: 0.95,
      });
      const node = new THREE.Mesh(nodeGeometry, material);
      node.position.set(
        Math.sin(angle) * panelRadius,
        2.72,
        Math.cos(angle) * panelRadius,
      );
      carousel.add(node);
      nodeMaterials.push(material);
      return node;
    });

    const paletteObserver = new MutationObserver(() => {
      const styles = getComputedStyle(document.documentElement);
      accentColor.set(styles.getPropertyValue('--accent').trim());
      violetColor.set(styles.getPropertyValue('--accent-violet').trim());
      cyanColor.set(styles.getPropertyValue('--accent-cyan').trim());

      railMaterial.color.copy(violetColor);
      orbitMaterial.color.copy(cyanColor);
      coreMaterial.color.copy(accentColor);
      panelMaterials.forEach((material, index) => {
        material.color.copy(index % 2 ? violetColor : accentColor);
      });
      panelEdgeMaterials.forEach((material, index) => {
        material.color.copy(index % 2 ? violetColor : accentColor);
      });
      nodeMaterials.forEach((material, index) => {
        material.color.copy(index % 2 ? cyanColor : accentColor);
      });
    });
    paletteObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme', 'data-palette'],
    });

    const setCanvasSize = () => {
      const { width, height } = stage.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    let targetRotation = 0;
    let currentRotation = 0;
    let lastActiveIndex = -1;
    const updateScrollPosition = () => {
      const track = trackRef.current;
      const sticky = stickyRef.current;
      if (!track || !sticky || !track.offsetHeight) return;

      const stickyTop = Number.parseFloat(getComputedStyle(sticky).top) || 0;
      const scrollRange = track.offsetHeight - sticky.offsetHeight;
      const progress = scrollRange > 0
        ? THREE.MathUtils.clamp(
          (stickyTop - track.getBoundingClientRect().top) / scrollRange,
          0,
          1,
        )
        : 0;

      targetRotation = -progress * (projects.length - 1) * ((Math.PI * 2) / projects.length);
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`;
      }

      const nextActiveIndex = Math.round(progress * (projects.length - 1));
      if (nextActiveIndex !== lastActiveIndex) {
        lastActiveIndex = nextActiveIndex;
        setActiveIndex(nextActiveIndex);
      }
    };

    let frameId = 0;
    const timer = new THREE.Timer();
    timer.connect(document);
    const stageObserver = new ResizeObserver(setCanvasSize);
    stageObserver.observe(stage);
    const animate = timestamp => {
      frameId = window.requestAnimationFrame(animate);
      timer.update(timestamp);
      const elapsed = timer.getElapsed();
      const easing = 1 - Math.exp(-timer.getDelta() * 11);
      currentRotation += (targetRotation - currentRotation) * easing;
      carousel.rotation.y = currentRotation;

      rail.rotation.z = elapsed * 0.035;
      orbit.rotation.y = elapsed * 0.12;
      core.rotation.set(elapsed * 0.16, elapsed * 0.22, elapsed * 0.08);
      nodes.forEach((node, index) => {
        node.position.y = 2.72 + Math.sin(elapsed * 1.5 + index) * 0.12;
      });

      const stageBounds = stage.getBoundingClientRect();
      if (stageBounds.bottom > 0 && stageBounds.top < window.innerHeight) {
        renderer.render(scene, camera);
      }
    };

    setCarouselReady(true);
    window.addEventListener('scroll', updateScrollPosition, { passive: true });
    window.addEventListener('resize', setCanvasSize);
    updateScrollPosition();
    frameId = window.requestAnimationFrame(() => {
      setCanvasSize();
      updateScrollPosition();
      animate(performance.now());
    });

    return () => {
      window.cancelAnimationFrame(frameId);
      timer.dispose();
      window.removeEventListener('scroll', updateScrollPosition);
      window.removeEventListener('resize', setCanvasSize);
      paletteObserver.disconnect();
      stageObserver.disconnect();
      railGeometry.dispose();
      railMaterial.dispose();
      orbitGeometry.dispose();
      orbitMaterial.dispose();
      coreGeometry.dispose();
      coreMaterial.dispose();
      panelGeometry.dispose();
      panelEdgesGeometry.dispose();
      panelMaterials.forEach(material => material.dispose());
      panelEdgeMaterials.forEach(material => material.dispose());
      nodeGeometry.dispose();
      nodeMaterials.forEach(material => material.dispose());
      renderer.dispose();
    };
  }, [projects]);

  return (
    <div className={`projects-showcase ${carouselReady ? 'is-carousel-ready' : ''}`}>
      <div
        className="projects-scroll-track"
        ref={trackRef}
        style={{ '--project-count': projects.length }}
      >
        <div className="projects-sticky" ref={stickyRef}>
          <div className="project-carousel-viewport" ref={stageRef}>
            <canvas ref={canvasRef} className="project-carousel-canvas" aria-hidden="true" />
            <div className="project-carousel-display">
              <ProjectCard key={projects[activeIndex].number} project={projects[activeIndex]} />
            </div>
          </div>
          <div className="project-carousel-hud">
            <span>SCROLL TO ROTATE</span>
            <span className="project-carousel-count" aria-live="polite" aria-atomic="true">
              <strong>{String(activeIndex + 1).padStart(2, '0')}</strong>
              {' / '}
              {String(projects.length).padStart(2, '0')}
            </span>
            <div className="project-carousel-progress" aria-hidden="true">
              <span ref={progressRef} />
            </div>
          </div>
        </div>
      </div>
      <div className="projects-grid projects-grid-fallback">
        {projects.map(project => <ProjectCard key={project.number} project={project} />)}
      </div>
    </div>
  );
}

export default ProjectCarousel;
