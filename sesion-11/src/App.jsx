// Level 3 · Redstone: uniforms and time
// Install: npm install three @react-three/fiber

import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { vertex, fragment } from './shaders'
import { OrbitControls } from '@react-three/drei'
import { DoubleSide } from 'three'

function ShaderPlane() {

    const material = useRef()

    // Created once: without useMemo the object is rebuilt on every render
    const uniforms = useMemo(
        () => ({
            uTime: { value: 0 },
            // uSpeed: { value: 4.0 },
            // uBlocks: { value: 32 }
        }),
        []
    )

    // Runs every frame: delta is the seconds since the previous frame
    useFrame((_, delta) => {
        material.current.uniforms.uTime.value += delta
    })

    return (
        <>  
            <OrbitControls />
            <mesh rotation-x={-1}>
                <planeGeometry args={[2, 2, 64, 64]} />
                <shaderMaterial
                    ref={material}
                    uniforms={uniforms}
                    vertexShader={vertex}
                    fragmentShader={fragment}
                    side={DoubleSide}
                    wireframe
                />
            </mesh>
        </>
    )
}

export default function App() {
    return (
        // The Canvas fills its parent, so the parent needs a height
        <div style={{ width: '100vw', height: '100vh', background: '#1A1C18' }}>
            <Canvas camera={{ position: [0, 0, 3] }}>
                <ShaderPlane />
            </Canvas>
        </div>
    )
}