import { RigidBody } from "@react-three/rapier";

export default function Floor(props) {
    return (
        <RigidBody type="fixed">
            <mesh {...props}>
                <planeGeometry args={[20, 20]} />
                <meshStandardMaterial color={"white"} />
            </mesh>
        </RigidBody>
    )
}