import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export const HeroSphere3D: React.FC = () => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const isSoftwareGl = detectSoftwareWebGL();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setContextLost(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 640;
    renderer.setSize(width, height);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const handleContextRestored = () => {
      setContextLost(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.25, 6.4);

    // Studio environment reflection via PMREM RoomEnvironment
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    pmremGenerator.dispose();

    // Warm/cool studio lighting rig
    const keyLight = new THREE.DirectionalLight(0xe0f2fe, 2.2);
    keyLight.position.set(5, 6, 5);
    scene.add(keyLight);

    const fillLight = new THREE.HemisphereLight(0x2563eb, 0x080d1b, 1.1);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(0x8b5cf6, 12, 20, 2);
    rimLight.position.set(-4, -2.5, -3);
    scene.add(rimLight);

    const cyanAccentLight = new THREE.PointLight(0x22d3ee, 10, 18, 2);
    cyanAccentLight.position.set(3.5, 2.5, 2.5);
    scene.add(cyanAccentLight);

    // Composite 3D Digital Sphere Assembly (THREE.Group with 6 distinct parts)
    const sphereGroup = new THREE.Group();
    scene.add(sphereGroup);

    // Part 1: Inner faceted obsidian-metallic geodesic core
    const coreGeo = new THREE.IcosahedronGeometry(1.18, 2);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x0c152c,
      metalness: 0.85,
      roughness: 0.22,
      clearcoat: 1.0,
      clearcoatRoughness: 0.12,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    sphereGroup.add(coreMesh);

    // Part 2: Glowing electric-blue wireframe lattice shell
    const latticeBaseGeo = new THREE.IcosahedronGeometry(1.52, 2);
    const latticeEdgesGeo = new THREE.EdgesGeometry(latticeBaseGeo, 1);
    latticeBaseGeo.dispose();
    const latticeMat = new THREE.LineBasicMaterial({
      color: 0x2563eb,
      transparent: true,
      opacity: 0.52,
    });
    const latticeMesh = new THREE.LineSegments(latticeEdgesGeo, latticeMat);
    sphereGroup.add(latticeMesh);

    // Part 3: Three angled precision orbital rings
    const ringGeo1 = new THREE.TorusGeometry(2.05, 0.014, 16, 120);
    const ringMat1 = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: 0x0891b2,
      emissiveIntensity: 0.65,
      metalness: 0.9,
      roughness: 0.2,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.set(Math.PI / 3.1, Math.PI / 6, 0);
    sphereGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(2.28, 0.011, 16, 120);
    const ringMat2 = new THREE.MeshStandardMaterial({
      color: 0x8b5cf6,
      emissive: 0x6d28d9,
      emissiveIntensity: 0.55,
      metalness: 0.88,
      roughness: 0.25,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.set(-Math.PI / 3.4, -Math.PI / 5, Math.PI / 4);
    sphereGroup.add(ring2);

    const ringGeo3 = new THREE.TorusGeometry(2.5, 0.008, 12, 120);
    const ringMat3 = new THREE.MeshStandardMaterial({
      color: 0x60a5fa,
      metalness: 0.95,
      roughness: 0.15,
      transparent: true,
      opacity: 0.65,
    });
    const ring3 = new THREE.Mesh(ringGeo3, ringMat3);
    ring3.rotation.set(Math.PI / 2.2, 0.2, -Math.PI / 7);
    sphereGroup.add(ring3);

    // Part 4: Fibonacci sphere network nodes via InstancedMesh
    const nodeCount = 72;
    const nodeCoords: THREE.Vector3[] = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const nodeRadius = 1.72;
    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const rAtY = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const x = Math.cos(theta) * rAtY;
      const z = Math.sin(theta) * rAtY;
      nodeCoords.push(new THREE.Vector3(x * nodeRadius, y * nodeRadius, z * nodeRadius));
    }

    const nodeGeo = new THREE.SphereGeometry(0.032, 12, 12);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      emissive: 0x22d3ee,
      emissiveIntensity: 0.9,
      metalness: 0.4,
      roughness: 0.2,
    });
    const nodeInstances = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
    const dummy = new THREE.Object3D();
    const tmpColor = new THREE.Color();
    for (let i = 0; i < nodeCount; i++) {
      dummy.position.copy(nodeCoords[i]);
      const scale = i % 5 === 0 ? 1.45 : 0.85 + (i % 3) * 0.15;
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();
      nodeInstances.setMatrixAt(i, dummy.matrix);
      tmpColor.setHex(i % 3 === 0 ? 0x22d3ee : i % 3 === 1 ? 0x60a5fa : 0xa78bfa);
      nodeInstances.setColorAt(i, tmpColor);
    }
    nodeInstances.instanceMatrix.needsUpdate = true;
    if (nodeInstances.instanceColor) nodeInstances.instanceColor.needsUpdate = true;
    nodeInstances.computeBoundingSphere();
    sphereGroup.add(nodeInstances);

    // Part 5: Intelligent neural connection filaments between proximal nodes
    const linkPositions: number[] = [];
    const maxDist = 0.86;
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        if (nodeCoords[i].distanceTo(nodeCoords[j]) < maxDist) {
          linkPositions.push(
            nodeCoords[i].x,
            nodeCoords[i].y,
            nodeCoords[i].z,
            nodeCoords[j].x,
            nodeCoords[j].y,
            nodeCoords[j].z,
          );
        }
      }
    }
    const linksGeo = new THREE.BufferGeometry();
    linksGeo.setAttribute('position', new THREE.Float32BufferAttribute(linkPositions, 3));
    const linksMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.34,
    });
    const linksMesh = new THREE.LineSegments(linksGeo, linksMat);
    sphereGroup.add(linksMesh);

    // Part 6: Outer ambient particle field (blue & violet data motes)
    const particleCount = 260;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);
    const palette = [new THREE.Color(0x2563eb), new THREE.Color(0x8b5cf6), new THREE.Color(0x22d3ee)];

    for (let i = 0; i < particleCount; i++) {
      const r = 2.15 + Math.random() * 1.45;
      const u = Math.random() * 2 - 1;
      const phi = Math.random() * Math.PI * 2;
      const s = Math.sqrt(1 - u * u);
      particlePositions[i * 3] = r * s * Math.cos(phi);
      particlePositions[i * 3 + 1] = r * u;
      particlePositions[i * 3 + 2] = r * s * Math.sin(phi);

      const c = palette[i % palette.length];
      particleColors[i * 3] = c.r;
      particleColors[i * 3 + 1] = c.g;
      particleColors[i * 3 + 2] = c.b;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particlesGeo.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));
    const particlesMat = new THREE.PointsMaterial({
      size: 0.042,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      sizeAttenuation: true,
    });
    const particles = new THREE.Points(particlesGeo, particlesMat);
    sphereGroup.add(particles);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer parallax targets
    let targetPointerX = 0;
    let targetPointerY = 0;
    let currentPointerX = 0;
    let currentPointerY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetPointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.55;
      targetPointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.35;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 640;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      currentPointerX = THREE.MathUtils.damp(currentPointerX, targetPointerX, 4, delta);
      currentPointerY = THREE.MathUtils.damp(currentPointerY, targetPointerY, 4, delta);

      if (!prefersReducedMotion) {
        sphereGroup.rotation.y = elapsed * 0.14 + currentPointerX;
        sphereGroup.rotation.x = Math.sin(elapsed * 0.25) * 0.08 + currentPointerY;
        coreMesh.rotation.y = -elapsed * 0.12;
        ring1.rotation.z += delta * 0.18;
        ring2.rotation.z -= delta * 0.14;
        ring3.rotation.x += delta * 0.1;
        particles.rotation.y = -elapsed * 0.05;
      } else {
        sphereGroup.rotation.y = currentPointerX * 0.3;
        sphereGroup.rotation.x = currentPointerY * 0.3;
      }

      renderer.render(scene, camera);

      if (prefersReducedMotion) {
        return;
      }
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);

      coreGeo.dispose();
      coreMat.dispose();
      latticeEdgesGeo.dispose();
      latticeMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      ringGeo3.dispose();
      ringMat3.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      linksGeo.dispose();
      linksMat.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();
      envTexture.dispose();

      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative w-full h-full min-h-[340px] sm:min-h-[440px] lg:min-h-[540px] flex items-center justify-center">
      {contextLost ? (
        <div className="w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-gradient-to-br from-[#2563EB]/30 via-[#8B5CF6]/20 to-[#22D3EE]/30 border border-white/15 flex items-center justify-center">
          <div className="w-44 h-44 rounded-full border border-[#22D3EE]/40 bg-[#121D38]/80" />
        </div>
      ) : (
        <div ref={mountRef} className="w-full h-full" aria-label="Interactive 3D digital neural sphere" />
      )}
    </div>
  );
};
