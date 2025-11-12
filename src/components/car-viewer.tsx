"use client";

import type { CarConfiguration } from "@/lib/types";
import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

interface CarViewerProps {
  configuration: CarConfiguration;
}

const CarViewer: React.FC<CarViewerProps> = ({ configuration }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);

  const carBodyRef = useRef<THREE.Mesh>();
  const spoilerRef = useRef<THREE.Mesh>();

  useEffect(() => {
    if (!mountRef.current || rendererRef.current) return;

    const currentMount = mountRef.current;

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(
      50,
      currentMount.clientWidth / currentMount.clientHeight,
      0.1,
      1000
    );
    camera.position.set(3, 2, 5);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    rendererRef.current = renderer;
    currentMount.appendChild(renderer.domElement);

    const environmentTexture = new THREE.CubeTextureLoader().load([
        'px.jpg', 'nx.jpg',
        'py.jpg', 'ny.jpg',
        'pz.jpg', 'nz.jpg'
    ]);
    environmentTexture.mapping = THREE.CubeReflectionMapping;

    const ambientLight = new THREE.AmbientLight(0xffffff, 1);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 3);
    directionalLight.position.set(5, 10, 7.5);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 1024;
    directionalLight.shadow.mapSize.height = 1024;
    scene.add(directionalLight);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.screenSpacePanning = false;
    controls.minDistance = 3;
    controls.maxDistance = 10;
    controls.maxPolarAngle = Math.PI / 1.9;
    controlsRef.current = controls;

    const carGroup = new THREE.Group();
    const bodyMaterial = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.8,
      roughness: 0.2,
      envMap: environmentTexture,
    });

    const bodyGeometry = new THREE.BoxGeometry(3.5, 1, 1.8);
    const carBody = new THREE.Mesh(bodyGeometry, bodyMaterial);
    carBody.position.y = 0.5;
    carBody.castShadow = true;
    carBody.receiveShadow = true;
    carGroup.add(carBody);
    carBodyRef.current = carBody;

    const wheelGeometry = new THREE.CylinderGeometry(0.4, 0.4, 0.3, 32);
    const wheelMaterial = new THREE.MeshStandardMaterial({
      color: 0x111111,
      metalness: 0.1,
      roughness: 0.8,
    });
    const wheelPositions = [
      new THREE.Vector3(1.2, 0, 0.9), new THREE.Vector3(1.2, 0, -0.9),
      new THREE.Vector3(-1.2, 0, 0.9), new THREE.Vector3(-1.2, 0, -0.9),
    ];
    wheelPositions.forEach((pos) => {
      const wheel = new THREE.Mesh(wheelGeometry, wheelMaterial);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.copy(pos);
      wheel.castShadow = true;
      carGroup.add(wheel);
    });

    scene.add(carGroup);

    const groundGeometry = new THREE.PlaneGeometry(20, 20);
    const groundMaterial = new THREE.MeshStandardMaterial({
      color: 0xbbbbbb,
      roughness: 0.9,
      metalness: 0,
    });
    const ground = new THREE.Mesh(groundGeometry, groundMaterial);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    const animate = () => {
      requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!currentMount || !renderer || !camera) return;
      camera.aspect = currentMount.clientWidth / currentMount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      if (currentMount && renderer) {
        currentMount.removeChild(renderer.domElement);
      }
      renderer.dispose();
      rendererRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (carBodyRef.current) {
      (
        carBodyRef.current.material as THREE.MeshStandardMaterial
      ).color.set(configuration.parts.paint);
    }

    if (sceneRef.current) {
      const spoilerId = configuration.parts.spoiler?.id;
      const existingSpoiler = spoilerRef.current;
      
      if (spoilerId && (!existingSpoiler || existingSpoiler.name !== spoilerId)) {
        if (existingSpoiler) {
            sceneRef.current.remove(existingSpoiler);
        }

        const spoilerData = configuration.parts.spoiler;
        let spoilerGeometry;
        if (spoilerData?.id === "spoiler-1") { // Wing
            spoilerGeometry = new THREE.BoxGeometry(0.2, 0.1, 1.6);
        } else { // Ducktail
            spoilerGeometry = new THREE.BoxGeometry(0.3, 0.2, 1.5);
            spoilerGeometry.translate(0.1,0,0);
        }
        
        const spoilerMaterial = new THREE.MeshStandardMaterial({
          color: 0x222222,
          metalness: 0.6,
          roughness: 0.4,
        });
        const spoiler = new THREE.Mesh(spoilerGeometry, spoilerMaterial);
        spoiler.position.set(-1.8, 1.1, 0);
        spoiler.castShadow = true;
        spoiler.name = spoilerId;
        sceneRef.current.add(spoiler);
        spoilerRef.current = spoiler;
      } else if (!spoilerId && existingSpoiler) {
        sceneRef.current.remove(existingSpoiler);
        spoilerRef.current = undefined;
      }
    }
  }, [configuration]);

  return <div ref={mountRef} className="w-full h-full bg-background" />;
};

export default CarViewer;
