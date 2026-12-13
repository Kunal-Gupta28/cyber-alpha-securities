"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

export function CyberModel() {
  const canvasHost = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    let cancelled = false;
    let frame = 0;
    let renderer: import("three").WebGLRenderer | undefined;
    let observer: ResizeObserver | undefined;
    let disposeScene = () => {};

    void import("three").then((THREE) => {
      const host = canvasHost.current;
      if (cancelled || !host) return;

      try {
        const scene = new THREE.Scene();
        disposeScene = () => {
          scene.traverse((object) => {
            if (object instanceof THREE.Mesh || object instanceof THREE.Points) {
              object.geometry.dispose();
              const materials = Array.isArray(object.material) ? object.material : [object.material];
              materials.forEach((material) => material.dispose());
            }
          });
        };
        const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 60);
        camera.position.set(0, 0, 7.2);

        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
        renderer.setClearColor(0x000000, 0);
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        host.appendChild(renderer.domElement);

        const rig = new THREE.Group();
        rig.rotation.set(-0.16, 0.18, -0.1);
        scene.add(rig);

        scene.add(new THREE.HemisphereLight(0xb8fff1, 0x07101b, 1.45));
        const keyLight = new THREE.PointLight(0x48ffe0, 48, 15);
        keyLight.position.set(2.8, 2.4, 4.5);
        scene.add(keyLight);
        const edgeLight = new THREE.PointLight(0xab71ff, 26, 12);
        edgeLight.position.set(-3.2, -1.5, 2);
        scene.add(edgeLight);

        const shell = new THREE.Mesh(
          new THREE.IcosahedronGeometry(1.22, 2),
          new THREE.MeshPhysicalMaterial({
            color: 0x53d7c8,
            emissive: 0x073b4c,
            emissiveIntensity: 1.15,
            metalness: 0.62,
            roughness: 0.2,
            transparent: true,
            opacity: 0.32,
            clearcoat: 1,
            clearcoatRoughness: 0.16,
          }),
        );
        rig.add(shell);

        const wireframe = new THREE.Mesh(
          new THREE.IcosahedronGeometry(1.25, 2),
          new THREE.MeshBasicMaterial({ color: 0x8dffed, wireframe: true, transparent: true, opacity: 0.7 }),
        );
        rig.add(wireframe);

        const core = new THREE.Mesh(
          new THREE.IcosahedronGeometry(0.56, 1),
          new THREE.MeshStandardMaterial({ color: 0xc1fff1, emissive: 0x28cdb9, emissiveIntensity: 1.7, metalness: 0.36, roughness: 0.18 }),
        );
        rig.add(core);

        const orbitRig = new THREE.Group();
        rig.add(orbitRig);
        const orbitMaterial = new THREE.MeshBasicMaterial({ color: 0x71f9e0, transparent: true, opacity: 0.74 });
        const orbit = new THREE.Mesh(new THREE.TorusGeometry(1.72, 0.009, 8, 180), orbitMaterial);
        orbit.rotation.set(1.02, 0.36, -0.32);
        orbitRig.add(orbit);

        const secondOrbit = new THREE.Mesh(
          new THREE.TorusGeometry(1.52, 0.006, 8, 180),
          new THREE.MeshBasicMaterial({ color: 0xb47dff, transparent: true, opacity: 0.78 }),
        );
        secondOrbit.rotation.set(0.35, 1.08, 0.52);
        orbitRig.add(secondOrbit);

        const satellite = new THREE.Mesh(
          new THREE.SphereGeometry(0.055, 20, 20),
          new THREE.MeshBasicMaterial({ color: 0xe3fff4 }),
        );
        satellite.position.set(1.39, 0.89, 0.18);
        orbitRig.add(satellite);

        const stars = new Float32Array(360 * 3);
        for (let index = 0; index < stars.length; index += 3) {
          stars[index] = (Math.random() - 0.5) * 7.2;
          stars[index + 1] = (Math.random() - 0.5) * 5.4;
          stars[index + 2] = -1.8 - Math.random() * 3.5;
        }
        const starGeometry = new THREE.BufferGeometry();
        starGeometry.setAttribute("position", new THREE.BufferAttribute(stars, 3));
        const starField = new THREE.Points(
          starGeometry,
          new THREE.PointsMaterial({ color: 0x8bded5, size: 0.018, transparent: true, opacity: 0.55, sizeAttenuation: true }),
        );
        scene.add(starField);

        const resize = () => {
          const { width, height } = host.getBoundingClientRect();
          if (width < 1 || height < 1 || !renderer) return;
          camera.aspect = width / height;
          camera.position.z = width < 520 ? 7.8 : 7.2;
          camera.updateProjectionMatrix();
          renderer.setSize(width, height, false);
          renderer.render(scene, camera);
        };
        observer = new ResizeObserver(resize);
        observer.observe(host);
        resize();

        if (!reduceMotion) {
          const animate = () => {
            frame = window.requestAnimationFrame(animate);
            rig.rotation.y += 0.0024;
            rig.rotation.x += 0.00055;
            orbitRig.rotation.z -= 0.0013;
            core.rotation.y -= 0.004;
            core.rotation.x += 0.001;
            renderer?.render(scene, camera);
          };
          frame = window.requestAnimationFrame(animate);
        }
      } catch {
        host.dataset.webgl = "unavailable";
      }
    });

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frame);
      observer?.disconnect();
      disposeScene();
      renderer?.dispose();
      renderer?.domElement.remove();
    };
  }, [reduceMotion]);

  return (
    <div className="hero-3d-stage" role="img" aria-label="Illustrative 3D cyber-security core model with orbiting signal rings">
      <div className="hero-3d-canvas" ref={canvasHost} aria-hidden="true" />
      <div className="model-hud model-hud-top" aria-hidden="true"><span>CAS / OBJECT 001</span><b>3D STUDY</b></div>
      <div className="model-hud model-hud-left" aria-hidden="true"><i /> SYSTEMS / IN CONTEXT</div>
      <div className="model-hud model-hud-right" aria-hidden="true">SIGNAL<br /><b>CLARITY</b></div>
      <div className="model-readout" aria-hidden="true"><span>CORE / 01</span><b>Understand the system.</b><small>ILLUSTRATIVE MODEL · NOT A LIVE SCAN</small></div>
      <span className="model-coordinate model-coordinate-a" aria-hidden="true">45° 08′ 12.8″ N</span>
      <span className="model-coordinate model-coordinate-b" aria-hidden="true">SECURE / BY DESIGN</span>
    </div>
  );
}
