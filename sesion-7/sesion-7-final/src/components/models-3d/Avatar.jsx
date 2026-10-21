import { RigidBody, CapsuleCollider } from "@react-three/rapier";
import { useCallback, useRef } from "react";

export default function Avatar(props) {
    const rigidBody = useRef(null);

    const handleJump = useCallback((e) => {
        e.stopPropagation();
        if (rigidBody.current) {
            // Impulso hacia arriba (salto) al hacer clic
            rigidBody.current.applyImpulse({ x: 2, y: 0, z: 2 }, true);
        }
    }, []);

    return (
        <RigidBody
            ref={rigidBody}
            colliders={false}
            lockRotations
            name="Avatar"
            restitution={1}
            {...props}
        >
            {/* Capsule Collider: [halfHeight, radius] */}
            {/* Altura total = 2 * halfHeight + 2 * radius = 2*(0.45) + 2*(0.35) = 1.6m */}
            <CapsuleCollider args={[0.45, 0.35]} position={[0, 0, 0]} />

            <group onClick={handleJump} cursor="pointer">
                {/* --- CABEZA Y CARA --- */}
                {/* Cabeza */}
                <mesh position={[0, 0.46, 0]} castShadow receiveShadow>
                    <sphereGeometry args={[0.24, 32, 32]} />
                    <meshStandardMaterial color="#ffcca8" roughness={0.6} />
                </mesh>

                {/* Ojos */}
                <mesh position={[-0.08, 0.48, 0.22]} castShadow>
                    <sphereGeometry args={[0.032, 16, 16]} />
                    <meshStandardMaterial color="#1a1a1a" roughness={0.1} />
                </mesh>
                <mesh position={[0.08, 0.48, 0.22]} castShadow>
                    <sphereGeometry args={[0.032, 16, 16]} />
                    <meshStandardMaterial color="#1a1a1a" roughness={0.1} />
                </mesh>

                {/* Brillo en los ojos */}
                <mesh position={[-0.07, 0.495, 0.24]}>
                    <sphereGeometry args={[0.012, 8, 8]} />
                    <meshBasicMaterial color="#ffffff" />
                </mesh>
                <mesh position={[0.09, 0.495, 0.24]}>
                    <sphereGeometry args={[0.012, 8, 8]} />
                    <meshBasicMaterial color="#ffffff" />
                </mesh>

                {/* Mejillas sonrojadas */}
                <mesh position={[-0.14, 0.42, 0.2]}>
                    <sphereGeometry args={[0.03, 16, 16]} />
                    <meshStandardMaterial color="#ff758f" roughness={0.8} />
                </mesh>
                <mesh position={[0.14, 0.42, 0.2]}>
                    <sphereGeometry args={[0.03, 16, 16]} />
                    <meshStandardMaterial color="#ff758f" roughness={0.8} />
                </mesh>

                {/* Sonrisa */}
                <mesh position={[0, 0.39, 0.22]} rotation={[0, 0, Math.PI]}>
                    <torusGeometry args={[0.04, 0.01, 8, 16, Math.PI]} />
                    <meshStandardMaterial color="#8b3a3a" />
                </mesh>

                {/* Gorra */}
                <mesh position={[0, 0.58, 0]} castShadow>
                    <cylinderGeometry args={[0.18, 0.25, 0.14, 24]} />
                    <meshStandardMaterial color="#e63946" roughness={0.4} />
                </mesh>
                {/* Visera de la gorra */}
                <mesh position={[0, 0.55, 0.18]} rotation={[0.15, 0, 0]} castShadow>
                    <boxGeometry args={[0.24, 0.03, 0.16]} />
                    <meshStandardMaterial color="#d90429" roughness={0.4} />
                </mesh>
                {/* Botón de la gorra */}
                <mesh position={[0, 0.66, 0]} castShadow>
                    <sphereGeometry args={[0.04, 16, 16]} />
                    <meshStandardMaterial color="#ffd166" roughness={0.3} />
                </mesh>

                {/* --- CUELLO --- */}
                <mesh position={[0, 0.21, 0]} castShadow receiveShadow>
                    <cylinderGeometry args={[0.09, 0.09, 0.08, 16]} />
                    <meshStandardMaterial color="#ffcca8" roughness={0.6} />
                </mesh>

                {/* --- TORSO Y ROPA --- */}
                {/* Torso (Buzo / Camiseta) */}
                <mesh position={[0, -0.02, 0]} castShadow receiveShadow>
                    <cylinderGeometry args={[0.25, 0.22, 0.38, 24]} />
                    <meshStandardMaterial color="#3a86ff" roughness={0.5} />
                </mesh>

                {/* Detalle frontal de la camiseta */}
                <mesh position={[0, -0.02, 0.23]} castShadow>
                    <boxGeometry args={[0.03, 0.34, 0.02]} />
                    <meshStandardMaterial color="#ffffff" roughness={0.5} />
                </mesh>

                {/* Cinturón */}
                <mesh position={[0, -0.23, 0]} castShadow>
                    <cylinderGeometry args={[0.225, 0.225, 0.06, 24]} />
                    <meshStandardMaterial color="#1a1a2e" roughness={0.3} />
                </mesh>
                {/* Hebilla del cinturón */}
                <mesh position={[0, -0.23, 0.23]}>
                    <boxGeometry args={[0.07, 0.05, 0.02]} />
                    <meshStandardMaterial color="#ffb703" metalness={0.8} roughness={0.2} />
                </mesh>

                {/* Mochila trasera */}
                <mesh position={[0, 0.02, -0.22]} castShadow receiveShadow>
                    <boxGeometry args={[0.26, 0.32, 0.12]} />
                    <meshStandardMaterial color="#fb8500" roughness={0.6} />
                </mesh>
                <mesh position={[0, -0.04, -0.28]} castShadow>
                    <boxGeometry args={[0.2, 0.14, 0.05]} />
                    <meshStandardMaterial color="#d46b08" roughness={0.6} />
                </mesh>

                {/* --- BRAZOS Y MANOS --- */}
                {/* Brazo Izquierdo */}
                <mesh position={[-0.31, 0, 0]} rotation={[0, 0, -0.15]} castShadow>
                    <cylinderGeometry args={[0.06, 0.06, 0.32, 16]} />
                    <meshStandardMaterial color="#3a86ff" roughness={0.5} />
                </mesh>
                {/* Mano Izquierda */}
                <mesh position={[-0.34, -0.18, 0]} castShadow>
                    <sphereGeometry args={[0.065, 16, 16]} />
                    <meshStandardMaterial color="#ffcca8" roughness={0.6} />
                </mesh>

                {/* Brazo Derecho */}
                <mesh position={[0.31, 0, 0]} rotation={[0, 0, 0.15]} castShadow>
                    <cylinderGeometry args={[0.06, 0.06, 0.32, 16]} />
                    <meshStandardMaterial color="#3a86ff" roughness={0.5} />
                </mesh>
                {/* Mano Derecha */}
                <mesh position={[0.34, -0.18, 0]} castShadow>
                    <sphereGeometry args={[0.065, 16, 16]} />
                    <meshStandardMaterial color="#ffcca8" roughness={0.6} />
                </mesh>

                {/* --- PIERNAS Y PIES --- */}
                {/* Pierna Izquierda (Pantalón) */}
                <mesh position={[-0.13, -0.48, 0]} castShadow receiveShadow>
                    <cylinderGeometry args={[0.075, 0.07, 0.4, 16]} />
                    <meshStandardMaterial color="#1d3557" roughness={0.7} />
                </mesh>
                {/* Zapato Izquierdo */}
                <mesh position={[-0.13, -0.74, 0.04]} castShadow receiveShadow>
                    <boxGeometry args={[0.14, 0.12, 0.24]} />
                    <meshStandardMaterial color="#ffffff" roughness={0.3} />
                </mesh>

                {/* Pierna Derecha (Pantalón) */}
                <mesh position={[0.13, -0.48, 0]} castShadow receiveShadow>
                    <cylinderGeometry args={[0.075, 0.07, 0.4, 16]} />
                    <meshStandardMaterial color="#1d3557" roughness={0.7} />
                </mesh>
                {/* Zapato Derecho */}
                <mesh position={[0.13, -0.74, 0.04]} castShadow receiveShadow>
                    <boxGeometry args={[0.14, 0.12, 0.24]} />
                    <meshStandardMaterial color="#ffffff" roughness={0.3} />
                </mesh>
            </group>
        </RigidBody>
    );
}
