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
  const wheelsRef = useRef<THREE.Group[]>([]);
  const doorsRef = useRef<THREE.Group[]>([]);
  const bonnetRef = useRef<THREE.Mesh>();
  const graphicsRef = useRef<THREE.Group>();
  const carGroupRef = useRef<THREE.Group>();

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
    camera.position.set(4, 2.5, 6);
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
    scene.environment = environmentTexture;

    const ambientLight = new THREE.AmbientLight(0xffffff, 1.5);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 4);
    directionalLight.position.set(7, 10, 5);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    scene.add(directionalLight);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.screenSpacePanning = false;
    controls.minDistance = 3;
    controls.maxDistance = 12;
    controls.maxPolarAngle = Math.PI / 2.1;
    controlsRef.current = controls;

    const carGroup = new THREE.Group();
    carGroupRef.current = carGroup;
    scene.add(carGroup);

    // Car Body
    const bodyMaterial = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.9,
      roughness: 0.3,
      envMap: environmentTexture,
    });
    const bodyGeometry = new THREE.BoxGeometry(3.6, 1, 1.8);
    const carBody = new THREE.Mesh(bodyGeometry, bodyMaterial);
    carBody.position.y = 0.7;
    carBody.castShadow = true;
    carBody.receiveShadow = true;
    carGroup.add(carBody);
    carBodyRef.current = carBody;

    // Cabin
    const cabinMaterial = new THREE.MeshStandardMaterial({
        color: 0x333333,
        metalness: 0.8,
        roughness: 0.2,
        envMap: environmentTexture,
    });
    const cabinGeometry = new THREE.BoxGeometry(1.6, 0.7, 1.6);
    const cabin = new THREE.Mesh(cabinGeometry, cabinMaterial);
    cabin.position.set(-0.2, 1.35, 0);
    cabin.castShadow = true;
    carGroup.add(cabin);

    // Windows
    const windowMaterial = new THREE.MeshStandardMaterial({
      color: 0x000000,
      metalness: 1.0,
      roughness: 0,
      transparent: true,
      opacity: 0.8
    });
    const frontWindow = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.6), windowMaterial);
    frontWindow.position.set(0.6, 1.35, 0);
    frontWindow.rotation.y = Math.PI / 2;
    frontWindow.rotation.x = 0.3;
    cabin.add(frontWindow)
    
    const rearWindow = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.6), windowMaterial);
    rearWindow.position.set(-1.0, 1.35, 0);
    rearWindow.rotation.y = -Math.PI / 2;
    rearWindow.rotation.x = -0.2;
    carGroup.add(rearWindow);

    // Headlights and Taillights
    const headlightMaterial = new THREE.MeshStandardMaterial({ color: 0xffffaa, emissive: 0xffee88, emissiveIntensity: 0 });
    const taillightMaterial = new THREE.MeshStandardMaterial({ color: 0xff0000, emissive: 0xdd0000, emissiveIntensity: 0 });

    const headlight = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.15, 0.6), headlightMaterial);
    headlight.position.set(1.8, 0.7, 0.6);
    carGroup.add(headlight);
    const headlight2 = headlight.clone();
    headlight2.position.z = -0.6;
    carGroup.add(headlight2);

    const taillight = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.15, 0.5), taillightMaterial);
    taillight.position.set(-1.8, 0.8, 0.6);
    carGroup.add(taillight);
    const taillight2 = taillight.clone();
    taillight2.position.z = -0.6;
    carGroup.add(taillight2);

    const wheelPositions = [
      new THREE.Vector3(1.2, 0.4, 0.9), new THREE.Vector3(1.2, 0.4, -0.9),
      new THREE.Vector3(-1.2, 0.4, 0.9), new THREE.Vector3(-1.2, 0.4, -0.9),
    ];
    
    wheelsRef.current = wheelPositions.map(pos => {
      const wheelGroup = new THREE.Group();
      wheelGroup.position.copy(pos);
      carGroup.add(wheelGroup);
      return wheelGroup;
    });

    const groundGeometry = new THREE.PlaneGeometry(30, 30);
    const groundMaterial = new THREE.MeshStandardMaterial({
      color: 0xcccccc,
      roughness: 0.8,
      metalness: 0.1,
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

  const createWheel = (type: string | undefined): THREE.Group => {
    const wheelGroup = new THREE.Group();

    const tireGeometry = new THREE.CylinderGeometry(0.4, 0.4, 0.3, 64);
    const tireMaterial = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.9 });
    const tire = new THREE.Mesh(tireGeometry, tireMaterial);
    tire.rotation.z = Math.PI / 2;
    wheelGroup.add(tire);
    
    const rimMaterial = new THREE.MeshStandardMaterial({ color: 0xcccccc, metalness: 1.0, roughness: 0.2 });
    let rimGeometry;

    switch (type) {
      case 'wheel-2': // Multi-spoke
        rimGeometry = new THREE.TorusGeometry(0.25, 0.03, 8, 12);
        break;
      case 'wheel-3': // Deep dish
        rimGeometry = new THREE.CylinderGeometry(0.3, 0.25, 0.35, 32);
        break;
      case 'wheel-1': // 5-spoke
      default:
        rimGeometry = new THREE.CylinderGeometry(0.28, 0.28, 0.32, 5);
        break;
    }

    const rim = new THREE.Mesh(rimGeometry, rimMaterial);
    rim.rotation.z = Math.PI / 2;
    wheelGroup.add(rim);

    return wheelGroup;
  }
  
  // Doors, Bonnet, Graphics need to be initialized in the main useEffect
  useEffect(() => {
    if (!carGroupRef.current) return;
    const carGroup = carGroupRef.current;
  
    // Initialize Doors
    const doorPositions = [
      new THREE.Vector3(0.3, 0.7, 0.9), // Left door
      new THREE.Vector3(0.3, 0.7, -0.9), // Right door
    ];
    doorsRef.current = doorPositions.map(pos => {
      const doorGroup = new THREE.Group();
      doorGroup.position.copy(pos);
      carGroup.add(doorGroup);
      return doorGroup;
    });
  
    // Initialize Graphics Group
    const newGraphicsGroup = new THREE.Group();
    graphicsRef.current = newGraphicsGroup;
    carGroup.add(newGraphicsGroup);

  }, [carGroupRef]);

  useEffect(() => {
    if (carBodyRef.current) {
      (
        carBodyRef.current.material as THREE.MeshStandardMaterial
      ).color.set(configuration.parts.paint);
    }
  }, [configuration.parts.paint]);


  useEffect(() => {
    if (wheelsRef.current.length > 0) {
      wheelsRef.current.forEach(wheelGroup => {
        // Clear existing wheel
        while(wheelGroup.children.length > 0){ 
          wheelGroup.remove(wheelGroup.children[0]); 
        }
        const newWheel = createWheel(configuration.parts.wheel?.id);
        wheelGroup.add(newWheel);
      })
    }
  }, [configuration.parts.wheel])


  useEffect(() => {
    if (!sceneRef.current) return;
    const scene = sceneRef.current;
    
    const existingSpoiler = spoilerRef.current;
    if (existingSpoiler) {
      scene.remove(existingSpoiler);
      spoilerRef.current = undefined;
    }
    
    const spoilerData = configuration.parts.spoiler;
    if (!spoilerData) return;

    let spoilerGeometry;
    const spoilerMaterial = new THREE.MeshStandardMaterial({
        color: 0x222222, metalness: 0.6, roughness: 0.4
    });

    if (spoilerData.id === "spoiler-1") { // Wing
        spoilerGeometry = new THREE.BoxGeometry(0.2, 0.1, 1.6);
    } else { // Ducktail
        spoilerGeometry = new THREE.BoxGeometry(0.3, 0.2, 1.5);
        spoilerGeometry.translate(0.1,0,0);
    }
    
    const newSpoiler = new THREE.Mesh(spoilerGeometry, spoilerMaterial);
    newSpoiler.position.set(-1.8, 1.3, 0); // Adjusted height
    newSpoiler.castShadow = true;
    newSpoiler.name = spoilerData.id;
    scene.add(newSpoiler);
    spoilerRef.current = newSpoiler;

  }, [configuration.parts.spoiler]);

  useEffect(() => {
    const doorData = configuration.parts.door;
    if (!doorData || doorsRef.current.length === 0) return;

    const doorMaterial = new THREE.MeshStandardMaterial().copy(carBodyRef.current!.material as THREE.MeshStandardMaterial);
    const doorGeometry = new THREE.BoxGeometry(1.2, 0.8, 0.1);

    doorsRef.current.forEach((doorGroup, index) => {
        while (doorGroup.children.length > 0) {
            doorGroup.remove(doorGroup.children[0]);
        }

        const door = new THREE.Mesh(doorGeometry, doorMaterial);
        doorGroup.add(door);

        // Scissor doors open upwards
        if (doorData.id === 'door-2') {
            const pivot = new THREE.Group();
            pivot.position.set(0.6, 0.4, 0); // Pivot at the front top edge
            door.position.set(-0.6, -0.4, 0);
            pivot.add(door);
            doorGroup.add(pivot);
            pivot.rotation.z = index === 0 ? -Math.PI / 4 : Math.PI / 4;
        }
    });

  }, [configuration.parts.door, configuration.parts.paint]);

  useEffect(() => {
    if (!carGroupRef.current) return;
    const carGroup = carGroupRef.current;
    
    if (bonnetRef.current) {
        carGroup.remove(bonnetRef.current);
        bonnetRef.current = undefined;
    }
    
    const bonnetData = configuration.parts.bonnet;
    if (!bonnetData) return;

    let bonnetMaterial;
    let bonnetGeometry = new THREE.BoxGeometry(1.4, 0.15, 1.5);
    
    if (bonnetData.id === "bonnet-2") { // Vented Carbon
      bonnetMaterial = new THREE.MeshStandardMaterial({ color: 0x444444, metalness: 0.7, roughness: 0.6 });
      // Could add vent details to geometry here
    } else { // Stock
      bonnetMaterial = new THREE.MeshStandardMaterial().copy(carBodyRef.current!.material as THREE.MeshStandardMaterial);
    }
    
    const newBonnet = new THREE.Mesh(bonnetGeometry, bonnetMaterial);
    newBonnet.position.set(1.1, 1.2, 0);
    newBonnet.castShadow = true;
    bonnetRef.current = newBonnet;
    carGroup.add(newBonnet);
  }, [configuration.parts.bonnet, configuration.parts.paint]);

  useEffect(() => {
    if (!graphicsRef.current) return;
    const group = graphicsRef.current;
    
    while(group.children.length > 0) {
        group.remove(group.children[0]);
    }

    const graphicsData = configuration.parts.graphics;
    if (!graphicsData) return;
    
    const decalMaterial = new THREE.MeshStandardMaterial({
        color: 0x1a1a1a,
        transparent: true,
        polygonOffset: true,
        polygonOffsetFactor: -4, // Z-fighting prevention
    });

    if (graphicsData.id === 'graphics-1') { // Racing stripes
      const stripeGeo = new THREE.BoxGeometry(3.6, 0.01, 0.4);
      const stripe1 = new THREE.Mesh(stripeGeo, decalMaterial);
      stripe1.position.set(0, 1.25, 0.3);
      const stripe2 = stripe1.clone();
      stripe2.position.set(0, 1.25, -0.3);
      group.add(stripe1, stripe2);
    } else if (graphicsData.id === 'graphics-2') { // Side decal
      const sideGeo = new THREE.BoxGeometry(2.0, 0.2, 0.01);
      const decal1 = new THREE.Mesh(sideGeo, decalMaterial);
      decal1.position.set(0, 0.7, 0.905);
      const decal2 = decal1.clone();
      decal2.position.z = -0.905;
      group.add(decal1, decal2);
    }

  }, [configuration.parts.graphics]);

  return <div ref={mountRef} className="w-full h-full bg-gray-200 dark:bg-gray-800" />;
};

export default CarViewer;
