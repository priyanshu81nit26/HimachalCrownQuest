"use client";

import { useEffect, useRef } from "react";

export function HeroScene() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};

    async function run() {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const THREE = await import("three");
      if (disposed) return;

      const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

      const scene = new THREE.Scene();
      scene.fog = new THREE.Fog(0x6d91d1, 9, 25);

      const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
      camera.position.set(0, 2.8, 12);

      const root = new THREE.Group();
      scene.add(root);

      scene.add(new THREE.HemisphereLight(0xffffff, 0x5b82cb, 1.45));
      const goldLight = new THREE.DirectionalLight(0xffffff, 2.1);
      goldLight.position.set(5, 7, 5);
      scene.add(goldLight);
      const rimLight = new THREE.DirectionalLight(0xd9e8ff, 1.3);
      rimLight.position.set(-6, 4, -4);
      scene.add(rimLight);

      const mountainMat = new THREE.MeshStandardMaterial({
        color: 0x4e72b1,
        roughness: 0.82,
        metalness: 0.1,
        flatShading: true,
      });
      const snowMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.72,
        metalness: 0.04,
        flatShading: true,
      });
      const goldMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: 0x315fa9,
        emissiveIntensity: 0.35,
        roughness: 0.36,
        metalness: 0.28,
      });

      for (let i = 0; i < 17; i += 1) {
        const h = 1.8 + (i % 4) * 0.28 + Math.sin(i * 1.4) * 0.35;
        const cone = new THREE.Mesh(new THREE.ConeGeometry(0.95 + (i % 3) * 0.22, h, 4), mountainMat);
        cone.position.set((i - 8) * 1.12, -2.1 + h / 2, -2 - (i % 5) * 0.5);
        cone.rotation.y = Math.PI / 4 + i * 0.1;
        root.add(cone);

        const cap = new THREE.Mesh(new THREE.ConeGeometry(0.3, h * 0.22, 4), snowMat);
        cap.position.set(cone.position.x, cone.position.y + h * 0.39, cone.position.z);
        cap.rotation.y = cone.rotation.y;
        root.add(cap);
      }

      const routeCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-6.4, -0.85, 0.5),
        new THREE.Vector3(-3.4, 0.05, -0.35),
        new THREE.Vector3(-0.8, 0.25, 0.35),
        new THREE.Vector3(2.2, -0.05, -0.42),
        new THREE.Vector3(5.8, 0.2, 0.2),
      ]);
      root.add(new THREE.Mesh(new THREE.TubeGeometry(routeCurve, 90, 0.035, 8), goldMat));

      const markers = new THREE.Group();
      root.add(markers);
      for (let i = 0; i < 12; i += 1) {
        const angle = (i / 12) * Math.PI * 2;
        const marker = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.24, 0.24), goldMat);
        marker.position.set(Math.cos(angle) * 4.8, -0.2 + Math.sin(i) * 0.18, Math.sin(angle) * 1.4);
        marker.rotation.set(i * 0.1, angle, i * 0.08);
        marker.userData.baseY = marker.position.y;
        markers.add(marker);
      }

      const grid = new THREE.GridHelper(16, 16, 0xffffff, 0x5b82cb);
      grid.position.y = -2.15;
      grid.position.z = -1.8;
      grid.material.transparent = true;
      grid.material.opacity = 0.28;
      root.add(grid);

      let pointerX = 0;
      let pointerY = 0;
      const clock = new THREE.Clock();

      function resize() {
        if (!canvas) return;
        const width = canvas.clientWidth || window.innerWidth;
        const height = canvas.clientHeight || window.innerHeight;
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
      }

      function onPointer(event: PointerEvent) {
        pointerX = (event.clientX / window.innerWidth - 0.5) * 2;
        pointerY = (event.clientY / window.innerHeight - 0.5) * 2;
      }

      function animate() {
        if (disposed) return;
        const t = clock.getElapsedTime();
        root.rotation.y = Math.sin(t * 0.16) * 0.08 + pointerX * 0.07;
        root.rotation.x = -0.05 + pointerY * 0.025;
        markers.rotation.y = t * 0.2;
        markers.children.forEach((child, index) => {
          child.position.y = child.userData.baseY + Math.sin(t * 1.5 + index) * 0.12;
          child.rotation.x += 0.01;
          child.rotation.y += 0.012;
        });
        camera.position.x = pointerX * 0.36;
        camera.lookAt(0, -0.45, -1.4);
        renderer.render(scene, camera);
        requestAnimationFrame(animate);
      }

      resize();
      animate();
      window.addEventListener("resize", resize);
      window.addEventListener("pointermove", onPointer);

      cleanup = () => {
        window.removeEventListener("resize", resize);
        window.removeEventListener("pointermove", onPointer);
        renderer.dispose();
      };
    }

    run();

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return <canvas className="hero-canvas" ref={canvasRef} aria-hidden="true" />;
}
