import React, { Suspense, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Box, Text } from '@react-three/drei';
import { RotateCcw, Move3d, ZoomIn } from 'lucide-react';

function BuildingModel({ variant = 'modern' }) {
  const meshRef = useRef();
  const [isRotating, setIsRotating] = useState(false);

  useFrame(() => {
    if (meshRef.current && isRotating) {
      meshRef.current.rotation.y += 0.01;
    }
  });

  // Simple building representation with boxes
  const buildingComponents = variant === 'modern' ? (
    <group ref={meshRef}>
      {/* Main tower */}
      <Box position={[0, 2, 0]} args={[2, 4, 2]}>
        <meshStandardMaterial color="#4a90a4" transparent opacity={0.8} />
      </Box>
      
      {/* Base */}      
      <Box position={[0, 0.5, 0]} args={[3, 1, 3]}>
        <meshStandardMaterial color="#2c5282" />
      </Box>
      
      {/* Top section */}
      <Box position={[0, 4.5, 0]} args={[1.5, 1, 1.5]}>
        <meshStandardMaterial color="#63b3ed" transparent opacity={0.9} />
      </Box>
      
      {/* Windows effect */}
      {Array.from({ length: 8 }, (_, i) => (
        <Box 
          key={i} 
          position={[0.9, 1 + i * 0.4, 0.9]} 
          args={[0.2, 0.3, 0.2]}
        >
          <meshStandardMaterial color="#ffd700" emissive="#ffd700" emissiveIntensity={0.2} />
        </Box>
      ))}
    </group>
  ) : (
    <group ref={meshRef}>
      {/* Victorian mansion */}
      <Box position={[0, 1, 0]} args={[3, 2, 2]}>
        <meshStandardMaterial color="#8b4513" />
      </Box>
      
      <Box position={[0, 2.5, 0]} args={[2, 1, 1.5]}>
        <meshStandardMaterial color="#a0522d" />
      </Box>
      
      {/* Turret */}
      <Box position={[1.5, 2, 1]} args={[0.8, 2.5, 0.8]}>
        <meshStandardMaterial color="#654321" />
      </Box>
    </group>
  );

  return (
    <>
      {buildingComponents}
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, -10, -10]} intensity={0.5} />
    </>
  );
}

function ViewerControls({ onAutoRotate }) {
  return (
    <div className="absolute top-4 right-4 flex flex-col gap-2 z-10">
      <button
        onClick={onAutoRotate}
        className="p-2 bg-surface/80 hover:bg-surface border border-gray-600 rounded-md transition-colors duration-200"
        title="Auto Rotate"
      >
        <RotateCcw className="w-4 h-4 text-text-primary" />
      </button>
    </div>
  );
}

export function Viewer3D({ variant = 'default', withControls = false, asset = null }) {
  const [autoRotate, setAutoRotate] = useState(false);

  const handleAutoRotate = () => {
    setAutoRotate(!autoRotate);
  };

  if (!asset) {
    return (
      <div className="w-full h-64 bg-surface rounded-lg flex items-center justify-center border border-gray-600">
        <Text className="text-text-secondary text-center">
          Generate a building to see the 3D preview
        </Text>
      </div>
    );
  }

  return (
    <div className="relative w-full h-64 bg-surface rounded-lg overflow-hidden border border-gray-600">
      {withControls && <ViewerControls onAutoRotate={handleAutoRotate} />}
      
      <Canvas camera={{ position: [5, 5, 5], fov: 50 }}>
        <Suspense fallback={null}>
          <BuildingModel variant={asset.tags.includes('modern') ? 'modern' : 'classic'} />
          <OrbitControls 
            enablePan={true} 
            enableZoom={true} 
            enableRotate={true}
            autoRotate={autoRotate}
            autoRotateSpeed={2}
          />
        </Suspense>
      </Canvas>
      
      <div className="absolute bottom-2 left-2 text-xs text-text-secondary bg-bg/80 px-2 py-1 rounded">
        Click and drag to rotate • Scroll to zoom
      </div>
    </div>
  );
}