import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface RoadEnvironmentProps {
  scrollProgress: number; // 0 to 1
  isDriving?: boolean;
}

export const RoadEnvironment: React.FC<RoadEnvironmentProps> = ({
  scrollProgress,
  isDriving = true,
}) => {
  const roadStripesRef = useRef<THREE.InstancedMesh>(null);
  const roadSurfaceRef = useRef<THREE.Mesh>(null);
  const forkRoadRef = useRef<THREE.Group>(null);
  const leftSceneryRef = useRef<THREE.Group>(null);
  const rightSceneryRef = useRef<THREE.Group>(null);
  const cloudsRef = useRef<THREE.Group>(null);
  const mountainLayersRef = useRef<THREE.Group>(null);
  const dustParticlesRef = useRef<THREE.Points>(null);

  // Dynamic colors based on scrollProgress
  // We compute terrain & fog tint
  const currentColors = useMemo(() => {
    // 0: Desert (#F58B24 / #075B50)
    // 0.25: Split (#FFC75A vs #104F46)
    // 0.5: Rocky (#D94337 / #547C85)
    // 0.75: Sunrise (#FFC75A / #398B78)
    // 1.0: Harmonious Dawn (#FFC75A & #075B50)
    return {
      leftGround: '#DE8934',
      rightGround: '#1F5A4E',
      roadAsphalt: '#252F2D',
      mountainTint: '#0E483E',
    };
  }, []);

  // Road Stripe Instanced Mesh Data (40 stripes moving along Z)
  const stripeCount = 36;
  const stripeDummy = useMemo(() => new THREE.Object3D(), []);

  // Procedural Cacti & Trees coordinates
  const leftProps = useMemo(() => {
    const items = [];
    for (let i = 0; i < 24; i++) {
      items.push({
        x: -4.5 - Math.random() * 8,
        z: -60 + i * 5,
        scale: 0.8 + Math.random() * 0.7,
        type: i % 3 === 0 ? 'cactus' : i % 3 === 1 ? 'rock' : 'bush',
      });
    }
    return items;
  }, []);

  const rightProps = useMemo(() => {
    const items = [];
    for (let i = 0; i < 24; i++) {
      items.push({
        x: 4.5 + Math.random() * 8,
        z: -60 + i * 5,
        scale: 0.8 + Math.random() * 0.7,
        type: i % 2 === 0 ? 'pine' : 'rock',
      });
    }
    return items;
  }, []);

  // Mountain layer ridges
  const mountainGeom = useMemo(() => {
    const geom = new THREE.ConeGeometry(12, 16, 4);
    return geom;
  }, []);

  // Dust particles
  const [particleGeo, particleCount] = useMemo(() => {
    const count = 120;
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = Math.random() * 4 + 0.2;
      pos[i * 3 + 2] = -40 + Math.random() * 50;
    }
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    return [geo, count];
  }, []);

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();
    const speed = isDriving ? 18.0 : 0.0;

    // Move Road Center Stripes along Z
    if (roadStripesRef.current) {
      for (let i = 0; i < stripeCount; i++) {
        const baseZ = -60 + i * 3.4;
        const currentZ = ((baseZ + time * speed) % 120) - 60;

        // Curve the road stripes based on scroll
        let curveX = 0;
        if (scrollProgress >= 0.15 && scrollProgress < 0.45) {
          curveX = Math.sin((currentZ + 40) * 0.05) * 1.5;
        } else if (scrollProgress >= 0.6 && scrollProgress < 0.85) {
          // Road split appearance
          curveX = -Math.sin(currentZ * 0.04) * 1.8;
        }

        stripeDummy.position.set(curveX, 0.02, currentZ);
        stripeDummy.scale.set(0.2, 0.02, 1.4);
        stripeDummy.updateMatrix();
        roadStripesRef.current.setMatrixAt(i, stripeDummy.matrix);
      }
      roadStripesRef.current.instanceMatrix.needsUpdate = true;
    }

    // Move roadside props continuously along Z to give impression of endless drive
    if (leftSceneryRef.current) {
      leftSceneryRef.current.children.forEach((child, i) => {
        child.position.z += delta * speed;
        if (child.position.z > 20) {
          child.position.z -= 110;
        }
      });
    }

    if (rightSceneryRef.current) {
      rightSceneryRef.current.children.forEach((child, i) => {
        child.position.z += delta * speed;
        if (child.position.z > 20) {
          child.position.z -= 110;
        }
      });
    }

    // Parallax Mountain Drift
    if (mountainLayersRef.current) {
      mountainLayersRef.current.position.x = Math.sin(scrollProgress * Math.PI * 2) * 4.0;
    }

    // Clouds Drift
    if (cloudsRef.current) {
      cloudsRef.current.children.forEach((cloud, idx) => {
        cloud.position.x += delta * (0.4 + idx * 0.15);
        if (cloud.position.x > 50) {
          cloud.position.x = -50;
        }
      });
    }

    // Dust particles drift
    if (dustParticlesRef.current) {
      const posAttr = dustParticlesRef.current.geometry.attributes.position as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        arr[i * 3 + 2] += delta * speed * 0.8;
        if (arr[i * 3 + 2] > 15) {
          arr[i * 3 + 2] = -50;
          arr[i * 3] = (Math.random() - 0.5) * 14;
        }
      }
      posAttr.needsUpdate = true;
    }

    // Fork road visibility in Scene 05 (0.58 to 0.78)
    if (forkRoadRef.current) {
      const targetOpacity = scrollProgress >= 0.55 && scrollProgress <= 0.82 ? 1 : 0.0;
      forkRoadRef.current.position.y = THREE.MathUtils.lerp(
        forkRoadRef.current.position.y,
        targetOpacity > 0 ? 0 : -2,
        0.08
      );
    }
  });

  // Calculate terrain materials based on story progress
  const isSplitScene = scrollProgress >= 0.18 && scrollProgress <= 0.52;
  const isRockyScene = scrollProgress > 0.48 && scrollProgress <= 0.65;
  const isSunrise = scrollProgress > 0.72;

  return (
    <group>
      {/* ================= SKY AND HORIZON DOME ================= */}
      {/* Soft atmospheric background sphere */}
      <mesh position={[0, 0, -80]}>
        <planeGeometry args={[220, 110]} />
        <meshBasicMaterial
          color={isSunrise ? '#FFC75A' : isRockyScene ? '#8C433E' : '#075B50'}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Sun / Dawn Disk */}
      <mesh position={[0, isSunrise ? 8 : 4, -75]}>
        <circleGeometry args={[isSunrise ? 14 : 9, 32]} />
        <meshBasicMaterial
          color={isSunrise ? '#FFE89E' : '#F58B24'}
          transparent
          opacity={0.88}
        />
      </mesh>

      {/* ================= CLOUDS ================= */}
      {/* Stylized rounded clouds matching the reference image's golden/warm orange clouds */}
      <group ref={cloudsRef} position={[0, 18, -45]}>
        {[-32, -14, 8, 28].map((cloudX, idx) => (
          <group key={idx} position={[cloudX, (idx % 2) * 4, -idx * 5]}>
            {/* Clustered spheres for cloud volume */}
            <mesh position={[0, 0, 0]}>
              <sphereGeometry args={[4.5, 16, 16]} />
              <meshBasicMaterial
                color={idx % 2 === 0 ? '#F58B24' : '#FFC75A'}
                transparent
                opacity={0.85}
              />
            </mesh>
            <mesh position={[-3.2, -0.8, 0]}>
              <sphereGeometry args={[3.2, 16, 16]} />
              <meshBasicMaterial
                color={idx % 2 === 0 ? '#FFC75A' : '#F58B24'}
                transparent
                opacity={0.82}
              />
            </mesh>
            <mesh position={[3.4, -0.6, 0]}>
              <sphereGeometry args={[3.5, 16, 16]} />
              <meshBasicMaterial
                color={idx % 2 === 0 ? '#F58B24' : '#E5732F'}
                transparent
                opacity={0.82}
              />
            </mesh>
            <mesh position={[0.5, 2.2, 0]}>
              <sphereGeometry args={[2.8, 16, 16]} />
              <meshBasicMaterial color="#FFF2D8" transparent opacity={0.9} />
            </mesh>
          </group>
        ))}
      </group>

      {/* ================= MOUNTAIN LAYERS (PARALLAX) ================= */}
      <group ref={mountainLayersRef} position={[0, 0, -65]}>
        {/* Layer 1: Distant Teal & Slate Peaks */}
        {[-48, -26, 0, 24, 46].map((mx, i) => (
          <mesh
            key={`m1-${i}`}
            position={[mx, 8, -12]}
            geometry={mountainGeom}
            scale={[1.8 + (i % 2) * 0.4, 1.4 + (i % 3) * 0.3, 1]}
          >
            <meshBasicMaterial color="#0B3E36" />
          </mesh>
        ))}

        {/* Layer 2: Mid-ground Red & Ochre Hills */}
        {[-40, -18, 12, 34].map((mx, i) => (
          <mesh
            key={`m2-${i}`}
            position={[mx, 4, -4]}
            geometry={mountainGeom}
            scale={[1.4, 0.9, 0.8]}
          >
            <meshBasicMaterial color={isRockyScene ? '#A93B2F' : '#C45D25'} />
          </mesh>
        ))}

        {/* Layer 3: Closer Golden Terraces */}
        {[-32, -8, 20].map((mx, i) => (
          <mesh
            key={`m3-${i}`}
            position={[mx, 1.5, 4]}
            geometry={mountainGeom}
            scale={[1.6, 0.5, 0.8]}
          >
            <meshBasicMaterial color="#DE8E35" />
          </mesh>
        ))}
      </group>

      {/* ================= MAIN ROAD ================= */}
      {/* Asphalt Surface */}
      <mesh
        ref={roadSurfaceRef}
        position={[0, 0.01, -10]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[4.2, 120]} />
        <meshStandardMaterial
          color="#1E2826"
          roughness={0.92}
          metalness={0.05}
        />
      </mesh>

      {/* Road Shoulders (Sandy Gravel) */}
      <mesh position={[-2.4, 0.005, -10]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.6, 120]} />
        <meshStandardMaterial color="#B07436" roughness={1.0} />
      </mesh>
      <mesh position={[2.4, 0.005, -10]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.6, 120]} />
        <meshStandardMaterial color={isSplitScene ? '#2A5D52' : '#B07436'} roughness={1.0} />
      </mesh>

      {/* Road Center Dashed Stripes (Instanced) */}
      <instancedMesh
        ref={roadStripesRef}
        args={[undefined, undefined, stripeCount]}
      >
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial color="#FFC75A" side={THREE.DoubleSide} />
      </instancedMesh>

      {/* Road Forking in Scene 05 */}
      <group ref={forkRoadRef} position={[0, -2, -25]}>
        {/* Branching Road Left */}
        <mesh position={[-4.5, 0.012, -15]} rotation={[-Math.PI / 2, 0, 0.35]}>
          <planeGeometry args={[3.6, 40]} />
          <meshStandardMaterial color="#2B241C" roughness={0.9} />
        </mesh>
        {/* Branching Road Right */}
        <mesh position={[4.5, 0.012, -15]} rotation={[-Math.PI / 2, 0, -0.35]}>
          <planeGeometry args={[3.6, 40]} />
          <meshStandardMaterial color="#192A26" roughness={0.9} />
        </mesh>
      </group>

      {/* ================= GROUND TERRAIN ================= */}
      {/* Left Ground (Golden Desert & Fields) */}
      <mesh position={[-28, 0, -10]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[50, 120]} />
        <meshStandardMaterial
          color={isRockyScene ? '#C25732' : currentColors.leftGround}
          roughness={0.95}
        />
      </mesh>

      {/* Right Ground (Forest / Mountains / Cool side) */}
      <mesh position={[28, 0, -10]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[50, 120]} />
        <meshStandardMaterial
          color={
            isSplitScene
              ? '#14463C'
              : isRockyScene
              ? '#8C382A'
              : isSunrise
              ? '#D28532'
              : currentColors.leftGround
          }
          roughness={0.95}
        />
      </mesh>

      {/* ================= ROADSIDE SCENERY ================= */}
      {/* Left Scenery: Cacti, Desert Boulders, Bushes */}
      <group ref={leftSceneryRef}>
        {leftProps.map((prop, idx) => (
          <group
            key={`left-${idx}`}
            position={[prop.x, 0, prop.z]}
            scale={[prop.scale, prop.scale, prop.scale]}
          >
            {prop.type === 'cactus' ? (
              // Saguaro Cactus
              <group position={[0, 1.4, 0]}>
                {/* Main stem */}
                <mesh castShadow>
                  <cylinderGeometry args={[0.22, 0.24, 2.8, 12]} />
                  <meshStandardMaterial color="#22634E" roughness={0.7} />
                </mesh>
                {/* Arm Left */}
                <mesh position={[-0.4, 0.2, 0]}>
                  <boxGeometry args={[0.5, 0.18, 0.18]} />
                  <meshStandardMaterial color="#22634E" roughness={0.7} />
                </mesh>
                <mesh position={[-0.65, 0.6, 0]}>
                  <cylinderGeometry args={[0.15, 0.16, 0.9, 10]} />
                  <meshStandardMaterial color="#22634E" roughness={0.7} />
                </mesh>
                {/* Arm Right */}
                <mesh position={[0.4, 0.5, 0]}>
                  <boxGeometry args={[0.5, 0.18, 0.18]} />
                  <meshStandardMaterial color="#22634E" roughness={0.7} />
                </mesh>
                <mesh position={[0.65, 0.85, 0]}>
                  <cylinderGeometry args={[0.15, 0.16, 0.8, 10]} />
                  <meshStandardMaterial color="#22634E" roughness={0.7} />
                </mesh>
              </group>
            ) : prop.type === 'rock' ? (
              // Desert Sandstone Boulder
              <mesh position={[0, 0.5, 0]} castShadow rotation={[0.2, 0.5, 0]}>
                <dodecahedronGeometry args={[0.9, 1]} />
                <meshStandardMaterial color="#A84C2F" roughness={0.9} />
              </mesh>
            ) : (
              // Desert Bush
              <mesh position={[0, 0.35, 0]} castShadow>
                <sphereGeometry args={[0.65, 8, 8]} />
                <meshStandardMaterial color="#708752" roughness={0.95} />
              </mesh>
            )}
          </group>
        ))}
      </group>

      {/* Right Scenery: Evergreen Pines & Craggy Rocks */}
      <group ref={rightSceneryRef}>
        {rightProps.map((prop, idx) => (
          <group
            key={`right-${idx}`}
            position={[prop.x, 0, prop.z]}
            scale={[prop.scale, prop.scale, prop.scale]}
          >
            {prop.type === 'pine' ? (
              // Stylized Pine Tree
              <group position={[0, 0, 0]}>
                <mesh position={[0, 0.5, 0]} castShadow>
                  <cylinderGeometry args={[0.16, 0.22, 1.0, 8]} />
                  <meshStandardMaterial color="#4A2A18" roughness={0.9} />
                </mesh>
                {/* Pine Needle Cones */}
                <mesh position={[0, 1.4, 0]} castShadow>
                  <coneGeometry args={[1.2, 1.4, 8]} />
                  <meshStandardMaterial
                    color={isSplitScene ? '#134D41' : '#28624E'}
                    roughness={0.75}
                  />
                </mesh>
                <mesh position={[0, 2.2, 0]} castShadow>
                  <coneGeometry args={[0.9, 1.2, 8]} />
                  <meshStandardMaterial
                    color={isSplitScene ? '#17564A' : '#2D6B56'}
                    roughness={0.75}
                  />
                </mesh>
                <mesh position={[0, 2.9, 0]} castShadow>
                  <coneGeometry args={[0.6, 1.0, 8]} />
                  <meshStandardMaterial
                    color={isSplitScene ? '#1B6053' : '#337660'}
                    roughness={0.75}
                  />
                </mesh>
              </group>
            ) : (
              // Mountain Granite Rock
              <mesh position={[0, 0.6, 0]} castShadow rotation={[0.4, 0.3, 0.2]}>
                <dodecahedronGeometry args={[0.85, 1]} />
                <meshStandardMaterial
                  color={isSplitScene ? '#334845' : '#8A4A32'}
                  roughness={0.85}
                />
              </mesh>
            )}
          </group>
        ))}
      </group>

      {/* ================= DUST PARTICLES ================= */}
      <points ref={dustParticlesRef}>
        <primitive object={particleGeo} />
        <pointsMaterial
          size={0.16}
          color="#FFD699"
          transparent
          opacity={0.55}
          sizeAttenuation
        />
      </points>
    </group>
  );
};
