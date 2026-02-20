import React, { Suspense, useEffect, useState, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Preload, useGLTF, Float } from '@react-three/drei';

import CanvasLoader from '../Loader';

const Computer = ({ isMobile }) => {
    const meshRef = useRef();
    const ringRef = useRef();

    useFrame((state, delta) => {
        if (meshRef.current) {
            meshRef.current.rotation.y += delta * 0.5;
            meshRef.current.rotation.x += delta * 0.2;
        }
        if (ringRef.current) {
            ringRef.current.rotation.x -= delta * 0.8;
            ringRef.current.rotation.z += delta * 0.4;
        }
    });

    return (
        <group>
            <Float speed={2} rotationIntensity={1} floatIntensity={2}>
                {/* Core Blockchain Block */}
                <mesh ref={meshRef} scale={isMobile ? 0.7 : 1}>
                    <dodecahedronGeometry args={[1.5, 0]} />
                    <meshStandardMaterial
                        color='#915eff'
                        emissive='#2b0f4d'
                        emissiveIntensity={1}
                        roughness={0.1}
                        metalness={0.8}
                    />
                </mesh>

                {/* Outer Network Wireframe */}
                <mesh scale={isMobile ? 0.9 : 1.3} ref={ringRef}>
                    <icosahedronGeometry args={[1.8, 1]} />
                    <meshStandardMaterial
                        color='#00cea8'
                        wireframe
                        transparent
                        opacity={0.3}
                    />
                </mesh>

                {/* Glowing Aura */}
                <pointLight distance={5} intensity={5} color="#915eff" />
            </Float>
        </group>
    );
};

const ComputersCanvas = () => {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        // Add a listener for changes to the screen size
        const mediaQuery = window.matchMedia("(max-width: 500px)");

        // Set the initial value of the `isMobile` state variable
        setIsMobile(mediaQuery.matches);

        // Define a callback function to handle changes to the media query
        const handleMediaQueryChange = (event) => {
            setIsMobile(event.matches);
        };

        // Add the callback function as a listener for changes to the media query
        mediaQuery.addEventListener("change", handleMediaQueryChange);

        // Remove the listener when the component is unmounted
        return () => {
            mediaQuery.removeEventListener("change", handleMediaQueryChange);
        };
    }, []);

    return (
        <Canvas
            frameloop='demand'
            shadows
            dpr={[1, 2]}
            camera={{ position: [20, 3, 5], fov: 25 }}
            gl={{ preserveDrawingBuffer: true }}
        >
            <Suspense fallback={<CanvasLoader />}>
                <OrbitControls
                    enableZoom={false}
                    maxPolarAngle={Math.PI / 2}
                    minPolarAngle={Math.PI / 2}
                />
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1} />
                <Computer isMobile={isMobile} />
            </Suspense>

            <Preload all />
        </Canvas>
    );
};

export default ComputersCanvas;
