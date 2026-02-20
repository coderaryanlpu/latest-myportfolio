import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';

import * as THREE from 'three';

// Helper Hook for smoothly transitioning opacity based on scroll
const useScrollOpacity = (activeOpacity, idleOpacity) => {
    const opacity = useRef(idleOpacity); // Start at idle
    const target = useRef(idleOpacity);
    const timer = useRef(null);

    useEffect(() => {
        const handleScroll = () => {
            target.current = activeOpacity; // Go bright on scroll
            if (timer.current) clearTimeout(timer.current);
            timer.current = setTimeout(() => {
                target.current = idleOpacity; // Return to dim after timeout
            }, 300); // Wait 300ms after scroll stops
        };

        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
            if (timer.current) clearTimeout(timer.current);
        };
    }, [activeOpacity, idleOpacity]);

    return { opacity, target };
};


const Particles = () => {
    const ref = useRef();
    const materialRef = useRef();
    const { opacity, target } = useScrollOpacity(0.7,0.3); // Active: 0.5 (Blue), Idle: 0.15 (Dimmed)

    // Generate random positions for particles
    const particles = React.useMemo(() => {
        const count = 60; // Reduced count for a cleaner "less dots" look
        const items = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            items[i * 3] = (Math.random() - 0.5) * 25;     // x
            items[i * 3 + 1] = (Math.random() - 0.5) * 25; // y
            items[i * 3 + 2] = (Math.random() - 0.5) * 25; // z
        }
        return items;
    }, []);

    // Create a circle texture
    const texture = React.useMemo(() => {
        const canvas = document.createElement('canvas');
        canvas.width = 32;
        canvas.height = 32;
        const context = canvas.getContext('2d');
        context.beginPath();
        context.arc(16, 16, 16, 0, 2 * Math.PI);
        context.fillStyle = 'white';
        context.fill();
        return new THREE.CanvasTexture(canvas);
    }, []);

    useFrame((state, delta) => {
        if (ref.current) {
            // Rotate only based on scroll position - kept original logic
            const scrollY = window.scrollY;
            ref.current.rotation.y = scrollY * 0.0005;
            ref.current.rotation.x = scrollY * 0.0002;
        }

        if (materialRef.current) {
            // Smoothly interpolate opacity
            opacity.current = THREE.MathUtils.lerp(opacity.current, target.current, delta * 4);
            materialRef.current.opacity = opacity.current;
        }
    });

    return (
        <points ref={ref}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={particles.length / 3}
                    array={particles}
                    itemSize={3}
                />
            </bufferGeometry>
            <pointsMaterial
                ref={materialRef}
                size={0.15} // Increased size slightly as circles look smaller than squares
                color="#4c6ef5"// Bright Blue Accent - "Less Dark" and vibrant
                sizeAttenuation={true}
                transparent={true}
                opacity={0.15} // Start dim
                map={texture}
                alphaTest={0.5}
            />
        </points>
    );
};

const Scene = () => {
    const meshRef = useRef();
    const { camera } = useThree();
    const { opacity: meshOpacity, target: meshTarget } = useScrollOpacity(0.8, 0.1); // Active: 0.7, Idle: 0.1

    // Using vanilla window scroll listener for smoother direct mapping
    // similar to the user's snippet logic
    useFrame((state, delta) => {
        const scrollY = window.scrollY;

        if (meshRef.current) {
            // Continuous rotation (time) + Scroll interaction (scrollY)
            const time = state.clock.getElapsedTime();
            meshRef.current.rotation.x = time * 0.15 + scrollY * 0.0005;
            meshRef.current.rotation.y = time * 0.15 + scrollY * 0.0005;

            // Interpolate Mesh Opacity
            meshOpacity.current = THREE.MathUtils.lerp(meshOpacity.current, meshTarget.current, delta * 4);
            // Need to update the material safely
            if (meshRef.current.material) {
                meshRef.current.material.opacity = meshOpacity.current;
            }
        }

        // Camera movement based on scroll - clamped to prevent "bursting" through the mesh
        // Stops zooming in when z reaches 4
        camera.position.z = Math.max(4, 8 - scrollY * 0.002);
        camera.rotation.y = scrollY * 0.0002;
    });

    return (
        <>
            <ambientLight intensity={0.2} />
            <pointLight position={[5, 5, 5]} intensity={1} />

            <Particles />

            <mesh ref={meshRef}>
                <icosahedronGeometry args={[2, 1]} />
                <meshStandardMaterial
                    color="#ffffff"
                    wireframe={true}
                    transparent={true}
                    opacity={0.1} // Start dim
                />
            </mesh>
        </>
    );
};

const CinematicCanvas = () => {
    return (
        <div className="fixed top-0 left-0 w-full h-full -z-10">
            <Canvas camera={{ position: [0, 0, 8], fov: 75 }}>
                <Scene />
            </Canvas>
        </div>
    );
};

export default CinematicCanvas;
