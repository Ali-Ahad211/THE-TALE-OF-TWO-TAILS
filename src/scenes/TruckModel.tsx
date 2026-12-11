import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface TruckModelProps {
  scrollProgress: number; // 0 to 1
  isDriving?: boolean;
}

export const TruckModel: React.FC<TruckModelProps> = ({ scrollProgress, isDriving = true }) => {
  const truckRef = useRef<THREE.Group>(null);
  const wheelsRef = useRef<THREE.Group[]>([]);
  const frontWheelsGroupRef = useRef<THREE.Group>(null);
  const suspensionRef = useRef<THREE.Group>(null);
  const dogEarsRef = useRef<THREE.Group>(null);
  const foxTailRef = useRef<THREE.Group>(null);
  const exhaustParticlesRef = useRef<THREE.Group>(null);

  // Materials
  const bodyPaint = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#0F4B41'), // Vintage Forest Green
    roughness: 0.35,
    metalness: 0.25,
  });

  const bodyCream = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#F7E7CE'), // Cream accent on roof & stripes
    roughness: 0.4,
    metalness: 0.1,
  });

  const chromeMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#E8ECEF'),
    roughness: 0.12,
    metalness: 0.92,
  });

  const rubberMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#1A1C1E'),
    roughness: 0.85,
    metalness: 0.05,
  });

  const woodMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#8C5029'),
    roughness: 0.75,
    metalness: 0.0,
  });

  const glassMaterial = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#A8DADC'),
    transparent: true,
    opacity: 0.55,
    roughness: 0.1,
    metalness: 0.1,
  });

  const headlightMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#FFF5D0'),
    emissive: new THREE.Color('#FFBE3B'),
    emissiveIntensity: 1.2,
    roughness: 0.2,
  });

  const taillightMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#D94337'),
    emissive: new THREE.Color('#D94337'),
    emissiveIntensity: 1.5,
    roughness: 0.3,
  });

  // Characters Materials
  const dogFur = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#E5A65E'), // Golden retriever/hound
    roughness: 0.8,
  });
  const dogBandana = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#F58B24'), // Warm orange
    roughness: 0.6,
  });
  const foxFur = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#D35400'), // Fox russet
    roughness: 0.7,
  });
  const foxScarf = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#398B78'), // Soft teal
    roughness: 0.7,
  });
  const whiteAccent = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#FFF8F0'),
    roughness: 0.8,
  });
  const blackNose = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#192321'),
    roughness: 0.4,
  });

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();

    // Rotate wheels when driving
    if (isDriving) {
      const speed = 12.0;
      wheelsRef.current.forEach((wheel) => {
        if (wheel) {
          wheel.rotation.x -= delta * speed;
        }
      });
    }

    // Steering & Road response based on scroll progress
    // Scenes:
    // 0.0 - 0.15: straight start
    // 0.15 - 0.30: gentle curve left
    // 0.30 - 0.45: gentle S curve right
    // 0.45 - 0.60: bumpy rough road (Scene 04)
    // 0.60 - 0.75: road split decision (Scene 05)
    // 0.75 - 0.90: sunrise path (Scene 06)
    // 0.90 - 1.0: final destination (Scene 07)

    let steerAngle = 0;
    let bumpIntensity = 0.015;

    if (scrollProgress >= 0.15 && scrollProgress < 0.32) {
      steerAngle = Math.sin((scrollProgress - 0.15) * Math.PI * 4) * 0.14;
    } else if (scrollProgress >= 0.32 && scrollProgress < 0.45) {
      steerAngle = -0.08 * Math.cos((scrollProgress - 0.32) * Math.PI * 6);
    } else if (scrollProgress >= 0.45 && scrollProgress < 0.62) {
      // Scene 04: The road gets rough!
      bumpIntensity = 0.065;
      steerAngle = Math.sin(time * 6) * 0.05;
    } else if (scrollProgress >= 0.62 && scrollProgress < 0.78) {
      // Scene 05: Two separate paths
      steerAngle = -0.12;
    } else if (scrollProgress >= 0.78) {
      // Calmer arrival
      bumpIntensity = 0.008;
      steerAngle = Math.sin(time * 0.8) * 0.02;
    }

    // Steer front wheels
    if (frontWheelsGroupRef.current) {
      frontWheelsGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        frontWheelsGroupRef.current.rotation.y,
        steerAngle,
        0.1
      );
    }

    // Suspension bouncing & chassis sway
    if (suspensionRef.current) {
      const bump = Math.sin(time * 14) * bumpIntensity + Math.cos(time * 22) * (bumpIntensity * 0.5);
      const roll = -steerAngle * 0.5 + Math.sin(time * 3) * 0.01;
      const pitch = (Math.sin(time * 12) * bumpIntensity * 0.4);

      suspensionRef.current.position.y = THREE.MathUtils.lerp(
        suspensionRef.current.position.y,
        bump,
        0.2
      );
      suspensionRef.current.rotation.z = THREE.MathUtils.lerp(
        suspensionRef.current.rotation.z,
        roll,
        0.1
      );
      suspensionRef.current.rotation.x = THREE.MathUtils.lerp(
        suspensionRef.current.rotation.x,
        pitch,
        0.15
      );
    }

    // Barnaby's ears fluttering in wind
    if (dogEarsRef.current) {
      dogEarsRef.current.rotation.z = Math.sin(time * 9) * 0.12;
      dogEarsRef.current.rotation.x = Math.cos(time * 11) * 0.08;
    }

    // Milo's bushy tail swaying
    if (foxTailRef.current) {
      foxTailRef.current.rotation.z = Math.sin(time * 4) * 0.2;
      foxTailRef.current.rotation.y = Math.cos(time * 3.5) * 0.15;
    }

    // Exhaust smoke particles
    if (exhaustParticlesRef.current) {
      exhaustParticlesRef.current.children.forEach((child, idx) => {
        const mesh = child as THREE.Mesh;
        mesh.position.z += delta * 1.5;
        mesh.position.y += delta * 0.8;
        mesh.scale.multiplyScalar(1 + delta * 0.6);
        if (mesh.position.z > 2.5) {
          mesh.position.set(0, 0, 0);
          mesh.scale.setScalar(0.08 + idx * 0.02);
        }
      });
    }
  });

  return (
    <group ref={truckRef} position={[0, 0.45, 0]} castShadow>
      {/* Dynamic Suspension & Body Root */}
      <group ref={suspensionRef}>
        {/* ================= PRIMARY CHASSIS & CAB ================= */}
        {/* Main Cab */}
        <mesh position={[0, 0.75, -0.45]} castShadow receiveShadow material={bodyPaint}>
          <boxGeometry args={[1.5, 0.9, 1.25]} />
        </mesh>

        {/* Cab Curved Roof (Cream accent) */}
        <mesh position={[0, 1.22, -0.45]} castShadow material={bodyCream}>
          <boxGeometry args={[1.44, 0.16, 1.2]} />
        </mesh>
        <mesh position={[0, 1.27, -0.45]} castShadow material={bodyCream}>
          <boxGeometry args={[1.32, 0.08, 1.08]} />
        </mesh>

        {/* Windshield */}
        <mesh position={[0, 0.9, -1.08]} rotation={[-0.2, 0, 0]} material={glassMaterial}>
          <planeGeometry args={[1.3, 0.55]} />
        </mesh>
        {/* Rear Cab Window */}
        <mesh position={[0, 0.88, 0.18]} material={glassMaterial}>
          <planeGeometry args={[1.1, 0.45]} />
        </mesh>
        {/* Side Windows */}
        <mesh position={[-0.76, 0.88, -0.45]} rotation={[0, -Math.PI / 2, 0]} material={glassMaterial}>
          <planeGeometry args={[0.7, 0.45]} />
        </mesh>
        <mesh position={[0.76, 0.88, -0.45]} rotation={[0, Math.PI / 2, 0]} material={glassMaterial}>
          <planeGeometry args={[0.7, 0.45]} />
        </mesh>

        {/* Front Hood Engine Bay */}
        <mesh position={[0, 0.56, -1.55]} castShadow receiveShadow material={bodyPaint}>
          <boxGeometry args={[1.38, 0.64, 1.1]} />
        </mesh>

        {/* Front Chrome Radiator Grille */}
        <group position={[0, 0.52, -2.11]}>
          <mesh material={chromeMaterial} castShadow>
            <boxGeometry args={[1.15, 0.45, 0.06]} />
          </mesh>
          {/* Grille Bars */}
          {[-0.12, -0.04, 0.04, 0.12].map((y, i) => (
            <mesh key={i} position={[0, y, 0.04]} material={chromeMaterial}>
              <boxGeometry args={[1.05, 0.025, 0.03]} />
            </mesh>
          ))}
          {/* Vintage Brand Badge */}
          <mesh position={[0, 0.15, 0.04]} rotation={[Math.PI / 2, 0, 0]} material={taillightMaterial}>
            <cylinderGeometry args={[0.06, 0.06, 0.02, 16]} />
          </mesh>
        </group>

        {/* Front Chrome Bumper */}
        <mesh position={[0, 0.22, -2.16]} castShadow material={chromeMaterial}>
          <boxGeometry args={[1.65, 0.14, 0.1]} />
        </mesh>
        {/* Bumper Over-riders */}
        <mesh position={[-0.45, 0.28, -2.18]} material={chromeMaterial}>
          <boxGeometry args={[0.08, 0.22, 0.06]} />
        </mesh>
        <mesh position={[0.45, 0.28, -2.18]} material={chromeMaterial}>
          <boxGeometry args={[0.08, 0.22, 0.06]} />
        </mesh>

        {/* Front Headlights */}
        <group position={[-0.56, 0.62, -2.08]}>
          <mesh material={chromeMaterial} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.13, 0.14, 0.1, 16]} />
          </mesh>
          <mesh position={[0, 0, -0.05]} rotation={[-Math.PI / 2, 0, 0]} material={headlightMaterial}>
            <sphereGeometry args={[0.11, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
          </mesh>
          {/* Headlight beam cone */}
          <mesh position={[0, -0.15, -2.0]} rotation={[-Math.PI / 2 + 0.1, 0, 0]}>
            <coneGeometry args={[0.9, 4.0, 16, 1, true]} />
            <meshBasicMaterial color="#FFF5D0" transparent opacity={0.12} side={THREE.DoubleSide} />
          </mesh>
        </group>

        <group position={[0.56, 0.62, -2.08]}>
          <mesh material={chromeMaterial} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.13, 0.14, 0.1, 16]} />
          </mesh>
          <mesh position={[0, 0, -0.05]} rotation={[-Math.PI / 2, 0, 0]} material={headlightMaterial}>
            <sphereGeometry args={[0.11, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
          </mesh>
          {/* Headlight beam cone */}
          <mesh position={[0, -0.15, -2.0]} rotation={[-Math.PI / 2 + 0.1, 0, 0]}>
            <coneGeometry args={[0.9, 4.0, 16, 1, true]} />
            <meshBasicMaterial color="#FFF5D0" transparent opacity={0.12} side={THREE.DoubleSide} />
          </mesh>
        </group>

        {/* Front Fenders */}
        <mesh position={[-0.74, 0.42, -1.45]} material={bodyPaint} castShadow>
          <boxGeometry args={[0.22, 0.45, 1.2]} />
        </mesh>
        <mesh position={[0.74, 0.42, -1.45]} material={bodyPaint} castShadow>
          <boxGeometry args={[0.22, 0.45, 1.2]} />
        </mesh>

        {/* Running Boards (Side Steps) */}
        <mesh position={[-0.8, 0.18, -0.35]} material={rubberMaterial}>
          <boxGeometry args={[0.18, 0.05, 1.1]} />
        </mesh>
        <mesh position={[0.8, 0.18, -0.35]} material={rubberMaterial}>
          <boxGeometry args={[0.18, 0.05, 1.1]} />
        </mesh>

        {/* Side Mirrors */}
        <group position={[-0.86, 0.85, -0.9]}>
          <mesh material={chromeMaterial} rotation={[0, 0, Math.PI / 3]}>
            <cylinderGeometry args={[0.015, 0.015, 0.18, 8]} />
          </mesh>
          <mesh position={[-0.1, 0.08, 0]} material={chromeMaterial} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.09, 0.09, 0.03, 16]} />
          </mesh>
        </group>
        <group position={[0.86, 0.85, -0.9]}>
          <mesh material={chromeMaterial} rotation={[0, 0, -Math.PI / 3]}>
            <cylinderGeometry args={[0.015, 0.015, 0.18, 8]} />
          </mesh>
          <mesh position={[0.1, 0.08, 0]} material={chromeMaterial} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.09, 0.09, 0.03, 16]} />
          </mesh>
        </group>

        {/* ================= TRUCK BED ================= */}
        {/* Bed Floor */}
        <mesh position={[0, 0.4, 0.95]} material={woodMaterial} receiveShadow castShadow>
          <boxGeometry args={[1.42, 0.08, 1.6]} />
        </mesh>

        {/* Bed Side Walls (Green steel + wooden stake rack) */}
        <mesh position={[-0.72, 0.58, 0.95]} material={bodyPaint} castShadow>
          <boxGeometry args={[0.08, 0.38, 1.6]} />
        </mesh>
        <mesh position={[0.72, 0.58, 0.95]} material={bodyPaint} castShadow>
          <boxGeometry args={[0.08, 0.38, 1.6]} />
        </mesh>

        {/* Wooden Bed Side Rails */}
        {[-0.72, 0.72].map((x, i) => (
          <group key={i} position={[x, 0.82, 0.95]}>
            <mesh material={woodMaterial} position={[0, 0.06, 0]}>
              <boxGeometry args={[0.05, 0.06, 1.55]} />
            </mesh>
            <mesh material={woodMaterial} position={[0, -0.06, 0]}>
              <boxGeometry args={[0.05, 0.06, 1.55]} />
            </mesh>
            {/* Stakes */}
            {[-0.6, 0, 0.6].map((z, j) => (
              <mesh key={j} position={[0, 0, z]} material={woodMaterial}>
                <boxGeometry args={[0.06, 0.22, 0.05]} />
              </mesh>
            ))}
          </group>
        ))}

        {/* Tailgate */}
        <mesh position={[0, 0.58, 1.74]} material={bodyPaint} castShadow>
          <boxGeometry args={[1.4, 0.38, 0.06]} />
        </mesh>
        {/* Tailgate Cream Plaque */}
        <mesh position={[0, 0.6, 1.78]} material={bodyCream}>
          <boxGeometry args={[0.9, 0.18, 0.02]} />
        </mesh>

        {/* Rear Fenders */}
        <mesh position={[-0.74, 0.45, 1.0]} material={bodyPaint} castShadow>
          <boxGeometry args={[0.22, 0.44, 0.9]} />
        </mesh>
        <mesh position={[0.74, 0.45, 1.0]} material={bodyPaint} castShadow>
          <boxGeometry args={[0.22, 0.44, 0.9]} />
        </mesh>

        {/* Rear Chrome Bumper & Taillights */}
        <mesh position={[0, 0.22, 1.82]} material={chromeMaterial} castShadow>
          <boxGeometry args={[1.62, 0.12, 0.08]} />
        </mesh>
        <mesh position={[-0.65, 0.25, 1.86]} rotation={[Math.PI / 2, 0, 0]} material={taillightMaterial}>
          <cylinderGeometry args={[0.06, 0.06, 0.04, 16]} />
        </mesh>
        <mesh position={[0.65, 0.25, 1.86]} rotation={[Math.PI / 2, 0, 0]} material={taillightMaterial}>
          <cylinderGeometry args={[0.06, 0.06, 0.04, 16]} />
        </mesh>

        {/* Exhaust Pipe & Particle Emitter */}
        <group position={[-0.55, 0.14, 1.75]}>
          <mesh material={chromeMaterial} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.035, 0.035, 0.22, 12]} />
          </mesh>
          <group ref={exhaustParticlesRef} position={[0, 0, 0.15]}>
            {[0, 1, 2, 3].map((idx) => (
              <mesh key={idx} position={[0, 0, idx * 0.4]}>
                <sphereGeometry args={[0.08, 8, 8]} />
                <meshStandardMaterial
                  color="#E4D5BC"
                  transparent
                  opacity={0.35 - idx * 0.07}
                  roughness={1}
                />
              </mesh>
            ))}
          </group>
        </group>

        {/* ================= CHARACTERS IN THE TRUCK ================= */}
        {/* CHARACTER 1: BARNABY (Golden Hound with Orange Bandana) */}
        {/* Positioned in truck bed, leaning joyfully over left rail */}
        <group position={[-0.32, 0.65, 0.65]}>
          {/* Body */}
          <mesh material={dogFur} castShadow position={[0, 0.22, 0]}>
            <capsuleGeometry args={[0.2, 0.28, 8, 16]} />
          </mesh>

          {/* Orange Bandana */}
          <mesh position={[0, 0.38, -0.06]} material={dogBandana} rotation={[0.2, 0, 0]}>
            <coneGeometry args={[0.22, 0.16, 16]} />
          </mesh>

          {/* Head */}
          <group position={[0, 0.52, -0.08]}>
            <mesh material={dogFur} castShadow>
              <sphereGeometry args={[0.18, 16, 16]} />
            </mesh>
            {/* Snout */}
            <mesh position={[0, -0.04, -0.16]} material={dogFur} castShadow>
              <boxGeometry args={[0.15, 0.12, 0.18]} />
            </mesh>
            {/* Nose */}
            <mesh position={[0, 0.02, -0.26]} material={blackNose}>
              <sphereGeometry args={[0.04, 10, 10]} />
            </mesh>
            {/* Friendly Eyes */}
            <mesh position={[-0.07, 0.06, -0.15]} material={blackNose}>
              <sphereGeometry args={[0.028, 8, 8]} />
            </mesh>
            <mesh position={[0.07, 0.06, -0.15]} material={blackNose}>
              <sphereGeometry args={[0.028, 8, 8]} />
            </mesh>
            {/* Floppy Ears (flutter in wind) */}
            <group ref={dogEarsRef}>
              <mesh position={[-0.18, -0.06, 0]} material={dogFur} rotation={[0, 0, 0.3]}>
                <boxGeometry args={[0.06, 0.26, 0.12]} />
              </mesh>
              <mesh position={[0.18, -0.06, 0]} material={dogFur} rotation={[0, 0, -0.3]}>
                <boxGeometry args={[0.06, 0.26, 0.12]} />
              </mesh>
            </group>
          </group>

          {/* Front Paws resting on rail */}
          <mesh position={[-0.22, 0.32, -0.22]} material={dogFur}>
            <boxGeometry args={[0.08, 0.08, 0.2]} />
          </mesh>
          <mesh position={[-0.05, 0.32, -0.22]} material={dogFur}>
            <boxGeometry args={[0.08, 0.08, 0.2]} />
          </mesh>
        </group>

        {/* CHARACTER 2: MILO (Clever Fox with Knitted Teal Scarf) */}
        {/* Seated on the right sideboard, gazing at horizon */}
        <group position={[0.35, 0.68, 0.8]}>
          {/* Body */}
          <mesh material={foxFur} castShadow position={[0, 0.2, 0]}>
            <capsuleGeometry args={[0.16, 0.22, 8, 16]} />
          </mesh>
          {/* White Chest Patch */}
          <mesh material={whiteAccent} position={[0, 0.22, -0.12]}>
            <sphereGeometry args={[0.11, 8, 8]} />
          </mesh>

          {/* Knitted Teal Scarf */}
          <mesh position={[0, 0.34, 0]} material={foxScarf}>
            <torusGeometry args={[0.16, 0.05, 8, 16]} />
          </mesh>
          {/* Scarf Tail flowing */}
          <mesh position={[0.12, 0.24, 0.12]} rotation={[0.4, 0.2, -0.2]} material={foxScarf}>
            <boxGeometry args={[0.06, 0.22, 0.03]} />
          </mesh>

          {/* Fox Head */}
          <group position={[0, 0.46, -0.05]}>
            <mesh material={foxFur} castShadow>
              <sphereGeometry args={[0.15, 16, 16]} />
            </mesh>
            {/* White cheeks */}
            <mesh position={[-0.08, -0.04, -0.08]} material={whiteAccent}>
              <sphereGeometry args={[0.07, 8, 8]} />
            </mesh>
            <mesh position={[0.08, -0.04, -0.08]} material={whiteAccent}>
              <sphereGeometry args={[0.07, 8, 8]} />
            </mesh>
            {/* Pointed Fox Snout */}
            <mesh position={[0, -0.04, -0.16]} rotation={[Math.PI / 2, 0, 0]} material={foxFur}>
              <coneGeometry args={[0.09, 0.18, 12]} />
            </mesh>
            {/* Black Nose Tip */}
            <mesh position={[0, -0.04, -0.25]} material={blackNose}>
              <sphereGeometry args={[0.026, 8, 8]} />
            </mesh>
            {/* Alert Eyes */}
            <mesh position={[-0.06, 0.04, -0.12]} material={blackNose}>
              <sphereGeometry args={[0.024, 8, 8]} />
            </mesh>
            <mesh position={[0.06, 0.04, -0.12]} material={blackNose}>
              <sphereGeometry args={[0.024, 8, 8]} />
            </mesh>
            {/* Pointed Fox Ears */}
            <mesh position={[-0.1, 0.16, 0]} rotation={[0, 0, 0.2]} material={foxFur}>
              <coneGeometry args={[0.06, 0.16, 8]} />
            </mesh>
            <mesh position={[-0.1, 0.15, -0.02]} rotation={[0, 0, 0.2]} material={whiteAccent}>
              <coneGeometry args={[0.035, 0.12, 8]} />
            </mesh>
            <mesh position={[0.1, 0.16, 0]} rotation={[0, 0, -0.2]} material={foxFur}>
              <coneGeometry args={[0.06, 0.16, 8]} />
            </mesh>
            <mesh position={[0.1, 0.15, -0.02]} rotation={[0, 0, -0.2]} material={whiteAccent}>
              <coneGeometry args={[0.035, 0.12, 8]} />
            </mesh>
          </group>

          {/* Bushy Fox Tail with White Tip */}
          <group ref={foxTailRef} position={[0, 0.1, 0.16]}>
            <mesh position={[0, 0.12, 0.14]} rotation={[0.6, 0, 0]} material={foxFur} castShadow>
              <capsuleGeometry args={[0.1, 0.24, 8, 12]} />
            </mesh>
            <mesh position={[0, 0.26, 0.24]} material={whiteAccent}>
              <sphereGeometry args={[0.08, 8, 8]} />
            </mesh>
          </group>
        </group>
      </group>

      {/* ================= WHEELS & RUNNING GEAR ================= */}
      {/* Front Wheels Group (Steerable) */}
      <group ref={frontWheelsGroupRef} position={[0, 0, -1.45]}>
        {/* Front Left Wheel */}
        <group position={[-0.82, 0, 0]}>
          <group
            ref={(el) => {
              if (el) wheelsRef.current[0] = el;
            }}
          >
            {/* Rubber Tire */}
            <mesh material={rubberMaterial} castShadow rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.34, 0.34, 0.24, 24]} />
            </mesh>
            {/* White-Wall Rim */}
            <mesh material={bodyCream} position={[-0.125, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.26, 0.26, 0.02, 24]} />
            </mesh>
            {/* Chrome Baby Moon Hubcap */}
            <mesh material={chromeMaterial} position={[-0.13, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <sphereGeometry args={[0.16, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
            </mesh>
          </group>
        </group>

        {/* Front Right Wheel */}
        <group position={[0.82, 0, 0]}>
          <group
            ref={(el) => {
              if (el) wheelsRef.current[1] = el;
            }}
          >
            {/* Rubber Tire */}
            <mesh material={rubberMaterial} castShadow rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.34, 0.34, 0.24, 24]} />
            </mesh>
            {/* White-Wall Rim */}
            <mesh material={bodyCream} position={[0.125, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.26, 0.26, 0.02, 24]} />
            </mesh>
            {/* Chrome Baby Moon Hubcap */}
            <mesh material={chromeMaterial} position={[0.13, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
              <sphereGeometry args={[0.16, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
            </mesh>
          </group>
        </group>
      </group>

      {/* Rear Wheels Group */}
      <group position={[0, 0, 1.05]}>
        {/* Rear Left Wheel */}
        <group position={[-0.82, 0, 0]}>
          <group
            ref={(el) => {
              if (el) wheelsRef.current[2] = el;
            }}
          >
            <mesh material={rubberMaterial} castShadow rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.34, 0.34, 0.24, 24]} />
            </mesh>
            <mesh material={bodyCream} position={[-0.125, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.26, 0.26, 0.02, 24]} />
            </mesh>
            <mesh material={chromeMaterial} position={[-0.13, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <sphereGeometry args={[0.16, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
            </mesh>
          </group>
        </group>

        {/* Rear Right Wheel */}
        <group position={[0.82, 0, 0]}>
          <group
            ref={(el) => {
              if (el) wheelsRef.current[3] = el;
            }}
          >
            <mesh material={rubberMaterial} castShadow rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.34, 0.34, 0.24, 24]} />
            </mesh>
            <mesh material={bodyCream} position={[0.125, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.26, 0.26, 0.02, 24]} />
            </mesh>
            <mesh material={chromeMaterial} position={[0.13, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
              <sphereGeometry args={[0.16, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
            </mesh>
          </group>
        </group>
      </group>

      {/* Soft Contact Shadow directly beneath truck */}
      <mesh position={[0, -0.32, -0.2]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.2, 4.4]} />
        <meshBasicMaterial color="#0A241F" transparent opacity={0.65} />
      </mesh>
    </group>
  );
};
