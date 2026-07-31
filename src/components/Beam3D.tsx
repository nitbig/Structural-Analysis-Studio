import { Canvas } from '@react-three/fiber';
import { OrbitControls, Grid, Text, Html } from '@react-three/drei';
import { Node, Span, Load, AnalysisResults } from '../types';
import * as THREE from 'three';
import { useMemo } from 'react';

interface Beam3DProps {
  nodes: Node[];
  spans: Span[];
  loads: Load[];
  results: AnalysisResults | null;
}

function BeamModel({ nodes, spans, loads, results }: Beam3DProps) {
  const totalLength = spans.reduce((sum, s) => sum + s.length, 0);
  const offsetX = -totalLength / 2;

  // Materials
  const concreteMaterial = new THREE.MeshStandardMaterial({
    color: '#94a3b8',
    roughness: 0.7,
    metalness: 0.1,
  });

  const supportMaterial = new THREE.MeshStandardMaterial({
    color: '#334155',
    roughness: 0.5,
  });

  return (
    <group position={[offsetX, 0, 0]}>
      {/* Beam Members */}
      {spans.map((span) => {
        const nodeI = nodes.find(n => n.id === span.nodeI)!;
        const length = span.length;
        return (
          <mesh 
            key={span.id} 
            position={[nodeI.x + length / 2, 0, 0]}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[length, 0.4, 0.4]} />
            <primitive object={concreteMaterial} attach="material" />
          </mesh>
        );
      })}

      {/* Supports */}
      {nodes.map((node) => {
        if (node.support === 'free') return null;
        
        return (
          <group key={node.id} position={[node.x, -0.2, 0]}>
            {node.support === 'fixed' && (
              <mesh position={[0, 0, 0]}>
                <boxGeometry args={[0.3, 0.6, 0.6]} />
                <primitive object={supportMaterial} attach="material" />
              </mesh>
            )}
            {(node.support === 'pinned' || node.support === 'roller') && (
              <mesh position={[0, -0.15, 0]}>
                <coneGeometry args={[0.2, 0.3, 4]} />
                <primitive object={supportMaterial} attach="material" />
              </mesh>
            )}
            {node.support === 'roller' && (
              <mesh position={[0, -0.35, 0]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.05, 0.05, 0.4]} />
                <meshStandardMaterial color="#64748b" />
              </mesh>
            )}
            {/* Reaction display */}
            {results && results.reactions[node.id] && Math.abs(results.reactions[node.id].Fy) > 0.1 && (
              <Html position={[0, -0.8, 0]} center>
                <div className="bg-white/90 px-2 py-1 rounded shadow text-xs font-mono whitespace-nowrap text-emerald-700 font-bold">
                  {results.reactions[node.id].Fy > 0 ? '↑' : '↓'} {Math.abs(results.reactions[node.id].Fy).toFixed(1)} kN
                </div>
              </Html>
            )}
          </group>
        );
      })}

      {/* Loads */}
      {loads.map((load) => {
        const span = spans.find(s => s.id === load.spanId)!;
        const nodeI = nodes.find(n => n.id === span.nodeI)!;
        
        if (load.type === 'point' && load.position !== undefined) {
          const x = nodeI.x + load.position;
          return (
            <group key={load.id} position={[x, 0.2, 0]}>
              <mesh position={[0, 0.4, 0]}>
                <cylinderGeometry args={[0.05, 0.01, 0.8]} />
                <meshStandardMaterial color="#ef4444" />
              </mesh>
              <Html position={[0, 1.0, 0]} center>
                <div className="bg-red-500 text-white px-2 py-0.5 rounded shadow text-xs font-mono font-bold whitespace-nowrap">
                  {load.magnitude} kN
                </div>
              </Html>
            </group>
          );
        } else if (load.type === 'udl') {
          const x = nodeI.x + span.length / 2;
          return (
            <group key={load.id} position={[x, 0.2, 0]}>
              <mesh position={[0, 0.1, 0]}>
                <boxGeometry args={[span.length - 0.2, 0.2, 0.1]} />
                <meshStandardMaterial color="#ef4444" opacity={0.6} transparent />
              </mesh>
              <Html position={[0, 0.4, 0]} center>
                <div className="bg-red-500 text-white px-2 py-0.5 rounded shadow text-xs font-mono font-bold whitespace-nowrap">
                  {load.magnitude} kN/m
                </div>
              </Html>
            </group>
          );
        }
        return null;
      })}
    </group>
  );
}

export default function Beam3D(props: Beam3DProps) {
  return (
    <Canvas
      shadows
      camera={{ position: [0, 2, 8], fov: 45 }}
      className="w-full h-full"
    >
      <color attach="background" args={['#f8fafc']} />
      
      <ambientLight intensity={0.5} />
      <directionalLight 
        position={[10, 10, 5]} 
        intensity={1} 
        castShadow 
        shadow-mapSize={[1024, 1024]}
      />
      
      <BeamModel {...props} />
      
      <Grid 
        infiniteGrid 
        fadeDistance={20} 
        sectionColor="#cbd5e1"
        cellColor="#f1f5f9"
        position={[0, -1, 0]}
      />
      <OrbitControls 
        enablePan={true}
        enableZoom={true}
        maxPolarAngle={Math.PI / 2 + 0.1}
      />
    </Canvas>
  );
}
