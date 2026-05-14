import React, { useState, useEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import "../styles/ColorHarmonizer.scss";

// Sub-componente para la escena 3D principal (Pirámide)
const ColorPyramid = ({ hue }: { hue: number }) => {
    const groupRef = useRef<THREE.Group>(null);

    // Rotación suave de la pirámide y sus luces
    useFrame((state) => {
        if (groupRef.current) {
            groupRef.current.rotation.y += 0.005;
            groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
        }
    });

    // Calcular las armonías para las 4 caras
    const h1 = hue;
    const h2 = (hue + 180) % 360;
    const h3 = (hue + 120) % 360;
    const h4 = (hue + 240) % 360;

    const c1 = `hsl(${h1}, 100%, 50%)`;
    const c2 = `hsl(${h2}, 100%, 50%)`;
    const c3 = `hsl(${h3}, 100%, 50%)`;
    const c4 = `hsl(${h4}, 100%, 50%)`;

    return (
        <group ref={groupRef}>
            {/* Pirámide: Un tetraedro tiene exactamente 4 caras (3 laterales + 1 base) */}
            <mesh>
                <tetrahedronGeometry args={[2.5]} />
                <meshStandardMaterial color="#ffffff" roughness={0.2} metalness={0.1} />
            </mesh>

            {/* Luces apuntando directamente al centro de cada una de las 4 caras de la pirámide */}
            <group>
                <pointLight color={c1} position={[-3.5, -3.5, -3.5]} intensity={150} distance={20} decay={2} />
                <pointLight color={c2} position={[3.5, 3.5, -3.5]} intensity={150} distance={20} decay={2} />
                <pointLight color={c3} position={[3.5, -3.5, 3.5]} intensity={150} distance={20} decay={2} />
                <pointLight color={c4} position={[-3.5, 3.5, 3.5]} intensity={150} distance={20} decay={2} />
            </group>
            
            {/* Luz ambiental muy suave para no perder los bordes completamente en la oscuridad */}
            <ambientLight intensity={0.15} />
        </group>
    );
};

const ColorHarmonizer: React.FC = () => {
    const [hue, setHue] = useState<number>(180);
    const [randomHue, setRandomHue] = useState<number>(0);

    // Efecto para cambiar el color aleatorio cada 3 segundos
    useEffect(() => {
        const interval = setInterval(() => {
            setRandomHue(Math.floor(Math.random() * 360));
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    const getHarmonies = (h: number) => [
        { type: 'Base', val: `hsl(${h}, 70%, 50%)` },
        { type: 'Complementario', val: `hsl(${(h + 180) % 360}, 70%, 50%)` },
        { type: 'Triada A', val: `hsl(${(h + 120) % 360}, 70%, 50%)` },
        { type: 'Triada B', val: `hsl(${(h + 240) % 360}, 70%, 50%)` },
    ];

    // Helper para renderizar la barra de degradado que une los 4 colores
    const renderGradientBar = (h: number) => {
        const colors = getHarmonies(h).map(c => c.val).join(', ');
        return (
            <div 
                className="gradient-bar" 
                style={{ background: `linear-gradient(to right, ${colors})` }}
            />
        );
    };

    // Helper para renderizar la leyenda de colores de forma separada a la pirámide
    const renderLegend = (h: number) => (
        <div className="legend">
            {getHarmonies(h).map((c) => (
                <div key={c.type} className="legend-item">
                    <div className="color-swatch" style={{ backgroundColor: c.val }} />
                    <span className="color-label">{c.type}</span>
                </div>
            ))}
        </div>
    );

    return (
        <section className="harmonies">
            <h3>Armonizador Manual (3D Pirámide)</h3>
            <input
                type="range"
                min="0"
                max="360"
                value={hue}
                onChange={(e) => setHue(Number(e.target.value))}
            />

            <div className="canvas-container">
                <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
                    <ColorPyramid hue={hue} />
                    <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1.5} />
                </Canvas>
            </div>
            
            {/* Barra de degradado 2D entre los 4 colores */}
            {renderGradientBar(hue)}

            {/* Mostrar leyenda de colores y texto abajo */}
            {renderLegend(hue)}

            <hr style={{ width: '100%', maxWidth: '400px', margin: '3rem 0', opacity: 0.3 }} />

            <h3>Armonizador Aleatorio (3D)</h3>
            <div className="canvas-container">
                <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
                    <ColorPyramid hue={randomHue} />
                    <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={-1.5} />
                </Canvas>
            </div>
            
            {/* Barra de degradado 2D entre los 4 colores */}
            {renderGradientBar(randomHue)}

            {/* Mostrar leyenda de colores y texto abajo */}
            {renderLegend(randomHue)}
        </section>
    );
};

export default ColorHarmonizer;