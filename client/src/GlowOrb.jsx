import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export default function GlowOrb() {
  const mountRef = useRef(null);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      setUnavailable(true);
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      mount.clientWidth / mount.clientHeight,
      0.1,
      100,
    );
    camera.position.z = 5;

    const sphere = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.08, 3),
      new THREE.MeshStandardMaterial({
        color: "#e5a5bb",
        roughness: 0.32,
        metalness: 0.08,
        transparent: true,
        opacity: 0.66,
      }),
    );
    scene.add(sphere);
    scene.add(new THREE.AmbientLight("#fff5f4", 2.4));

    const keyLight = new THREE.PointLight("#fff9f3", 32);
    keyLight.position.set(2, 3, 4);
    scene.add(keyLight);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.48, 0.012, 8, 120),
      new THREE.MeshBasicMaterial({
        color: "#a9aa69",
        transparent: true,
        opacity: 0.7,
      }),
    );
    ring.rotation.set(0.8, 0.3, -0.5);
    scene.add(ring);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let animationFrame;
    const render = () => {
      if (!reducedMotion) {
        sphere.rotation.y += 0.0018;
        sphere.rotation.x += 0.0007;
        ring.rotation.z += 0.0008;
      }
      renderer.render(scene, camera);
      animationFrame = window.requestAnimationFrame(render);
    };
    render();

    const resizeObserver = new ResizeObserver(() => {
      const { clientWidth, clientHeight } = mount;
      if (!clientWidth || !clientHeight) return;
      camera.aspect = clientWidth / clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(clientWidth, clientHeight);
    });
    resizeObserver.observe(mount);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      resizeObserver.disconnect();
      sphere.geometry.dispose();
      sphere.material.dispose();
      ring.geometry.dispose();
      ring.material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className={`glow-orb${unavailable ? " glow-orb--fallback" : ""}`}
      aria-hidden="true"
    />
  );
}
