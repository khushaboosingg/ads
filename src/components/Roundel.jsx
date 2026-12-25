import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

function makeRoundelTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const context = canvas.getContext('2d');
  const center = 256;
  const radius = 246;

  context.clearRect(0, 0, 512, 512);
  context.beginPath();
  context.arc(center, center, radius, 0, Math.PI * 2);
  context.fillStyle = '#11161b';
  context.fill();

  context.save();
  context.beginPath();
  context.arc(center, center, 192, 0, Math.PI * 2);
  context.clip();
  const colors = ['#fff', '#1679bd', '#fff', '#1679bd'];
  for (let index = 0; index < 4; index += 1) {
    context.beginPath();
    context.moveTo(center, center);
    context.arc(center, center, 192, (index * Math.PI) / 2, ((index + 1) * Math.PI) / 2);
    context.closePath();
    context.fillStyle = colors[index];
    context.fill();
  }
  context.restore();

  context.beginPath();
  context.arc(center, center, 205, 0, Math.PI * 2);
  context.strokeStyle = '#07090c';
  context.lineWidth = 9;
  context.stroke();

  context.save();
  context.fillStyle = '#f5f7f8';
  context.font = '700 74px Arial, sans-serif';
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  const letters = [
    { letter: 'B', angle: -Math.PI / 3 },
    { letter: 'M', angle: 0 },
    { letter: 'W', angle: Math.PI / 3 },
  ];
  letters.forEach(({ letter, angle }) => {
    context.save();
    context.translate(center + Math.sin(angle) * 218, center - Math.cos(angle) * 218);
    context.rotate(angle);
    context.fillText(letter, 0, 0);
    context.restore();
  });
  context.restore();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export default function Roundel({ className = '' }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(33, 1, 0.1, 20);
    camera.position.z = 4.5;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    mount.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);
    const metal = new THREE.MeshStandardMaterial({
      color: '#c5cbd0',
      metalness: 0.94,
      roughness: 0.2,
    });
    const darkMetal = new THREE.MeshStandardMaterial({
      color: '#171c21',
      metalness: 0.7,
      roughness: 0.28,
    });
    const face = new THREE.MeshStandardMaterial({
      map: makeRoundelTexture(),
      metalness: 0.12,
      roughness: 0.3,
    });

    const rim = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 0.13, 96), metal);
    rim.rotation.x = Math.PI / 2;
    group.add(rim);

    const inset = new THREE.Mesh(new THREE.CylinderGeometry(0.91, 0.91, 0.1, 96), darkMetal);
    inset.rotation.x = Math.PI / 2;
    inset.position.z = 0.09;
    group.add(inset);

    const emblem = new THREE.Mesh(new THREE.CircleGeometry(0.87, 96), face);
    emblem.position.z = 0.15;
    group.add(emblem);

    scene.add(new THREE.HemisphereLight('#edf5ff', '#101319', 2.2));
    const keyLight = new THREE.DirectionalLight('#ffffff', 4.2);
    keyLight.position.set(-2.5, 3.2, 4);
    scene.add(keyLight);
    const blueLight = new THREE.PointLight('#3f8dc6', 3.5, 8);
    blueLight.position.set(2.4, -1.5, 2.5);
    scene.add(blueLight);

    const pointer = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    const onPointerMove = (event) => {
      const bounds = mount.getBoundingClientRect();
      target.x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 0.42;
      target.y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 0.32;
    };
    const onPointerLeave = () => {
      target.x = 0;
      target.y = 0;
    };

    const resizeObserver = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    });
    resizeObserver.observe(mount);
    mount.addEventListener('pointermove', onPointerMove);
    mount.addEventListener('pointerleave', onPointerLeave);

    let frameId;
    let lastTime = 0;
    const render = (time) => {
      frameId = requestAnimationFrame(render);
      const elapsed = Math.min((time - lastTime) / 1000, 0.05);
      lastTime = time;
      pointer.x += (target.x - pointer.x) * Math.min(elapsed * 4, 1);
      pointer.y += (target.y - pointer.y) * Math.min(elapsed * 4, 1);
      group.rotation.y = Math.sin(time * 0.00042) * 0.12 + pointer.x;
      group.rotation.x = -pointer.y;
      renderer.render(scene, camera);
    };
    frameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      mount.removeEventListener('pointermove', onPointerMove);
      mount.removeEventListener('pointerleave', onPointerLeave);
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => {
            material.map?.dispose();
            material.dispose();
          });
        }
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={mountRef} className={`roundel-canvas ${className}`} aria-label="Three-dimensional BMW roundel" role="img" />;
}
