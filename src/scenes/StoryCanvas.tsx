import React, { useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { TruckModel } from './TruckModel';
import { RoadEnvironment } from './RoadEnvironment';

interface StoryCanvasProps {
  scrollProgress: number; // 0 to 1
  isDriving?: boolean;
}

// Camera Choreographer that smoothly interpolates based on scrollProgress
const CameraChoreographer: React.FC<{ scrollProgress: number }> = ({ scrollProgress }) => {
  const { camera } = useThree();
  const currentPos = useRef(new THREE.Vector3(0, 2.8, 6.2));
  const currentLookAt = useRef(new THREE.Vector3(0, 1.2, -4));

  useFrame((state, delta) => {
    // Determine target camera position & target lookAt for each story beat
    const targetPos = new THREE.Vector3();
    const targetLook = new THREE.Vector3();

    // Subtle pointer parallax
    const pointerX = state.pointer.x * 0.4;
    const pointerY = state.pointer.y * 0.2;

    if (scrollProgress < 0.12) {
      // SCENE 00 / HERO: Center-bottom behind truck (Reference composition)
      targetPos.set(0 + pointerX, 2.8 + pointerY, 6.4);
      targetLook.set(0, 1.2, -6);
    } else if (scrollProgress < 0.26) {
      // SCENE 01: Low chase angle, dynamic road feel
      targetPos.set(0.2 + pointerX, 2.2 + pointerY, 5.4);
      targetLook.set(0, 1.0, -8);
    } else if (scrollProgress < 0.42) {
      // SCENE 02: Wide angle revealing the split landscapes (left golden, right teal)
      targetPos.set(-1.8 + pointerX, 3.2 + pointerY, 6.0);
      targetLook.set(0.6, 1.3, -5);
    } else if (scrollProgress < 0.58) {
      // SCENE 03: Close-up on the Truck Buddies (Barnaby & Milo)
      targetPos.set(1.4 + pointerX, 2.1 + pointerY, 3.8);
      targetLook.set(-0.2, 1.2, 0.4);
    } else if (scrollProgress < 0.72) {
      // SCENE 04: Rocky pass, dramatic lower side view
      const rumble = Math.sin(state.clock.getElapsedTime() * 16) * 0.04;
      targetPos.set(-1.2 + pointerX, 2.4 + pointerY + rumble, 5.2);
      targetLook.set(0, 1.1, -4);
    } else if (scrollProgress < 0.86) {
      // SCENE 05: High elevation aerial shot seeing the forked paths
      targetPos.set(0 + pointerX, 7.8 + pointerY, 8.5);
      targetLook.set(0, 0.5, -6);
    } else if (scrollProgress < 0.94) {
      // SCENE 06: Sunrise peace, warm golden angle
      targetPos.set(1.6 + pointerX, 3.0 + pointerY, 5.8);
      targetLook.set(-0.2, 1.3, -6);
    } else {
      // SCENE 07: Panoramic final destination, triumphant wide shot
      targetPos.set(0 + pointerX, 4.0 + pointerY, 7.8);
      targetLook.set(0, 1.4, -8);
    }

    // Smooth exponential damping
    currentPos.current.lerp(targetPos, delta * 3.5);
    currentLookAt.current.lerp(targetLook, delta * 3.5);

    camera.position.copy(currentPos.current);
    camera.lookAt(currentLookAt.current);
  });

  return null;
};

export const StoryCanvas: React.FC<StoryCanvasProps> = ({
  scrollProgress,
  isDriving = true,
}) => {
  // Compute sky and fog color smoothly based on scroll
  const fogColor =
    scrollProgress > 0.72
      ? '#467B71'
      : scrollProgress > 0.48
      ? '#5C3833'
      : '#075B50';

  return (
    <div className="w-full h-full relative select-none">
      <Canvas
        shadows
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          alpha: false,
        }}
        camera={{ position: [0, 2.8, 6.4], fov: 48, near: 0.1, far: 240 }}
      >
        <color attach="background" args={[fogColor]} />
        <fog attach="fog" args={[fogColor, 25, 110]} />

        {/* Lighting Rig */}
        {/* Cool teal sky fill + dark ground fill */}
        <hemisphereLight
          args={['#54A292', '#142E28', 1.1]}
          position={[0, 50, 0]}
        />

        {/* Warm Golden Key Sunlight */}
        <directionalLight
          position={[12, 18, 10]}
          intensity={1.6}
          castShadow
          shadow-mapSize={[1024, 1024]}
          shadow-camera-left={-8}
          shadow-camera-right={8}
          shadow-camera-top={8}
          shadow-camera-bottom={-8}
          shadow-camera-near={0.5}
          shadow-camera-far={45}
          shadow-bias={-0.0005}
          color="#FFDF9E"
        />

        {/* Rim backlight from horizon */}
        <directionalLight
          position={[-8, 6, -20]}
          intensity={0.8}
          color="#F58B24"
        />

        {/* Dynamic camera following truck & scroll */}
        <CameraChoreographer scrollProgress={scrollProgress} />

        {/* 3D Road Environment */}
        <RoadEnvironment
          scrollProgress={scrollProgress}
          isDriving={isDriving}
        />

        {/* 3D Vintage Pickup Truck */}
        <TruckModel
          scrollProgress={scrollProgress}
          isDriving={isDriving}
        />
      </Canvas>
    </div>
  );
};
