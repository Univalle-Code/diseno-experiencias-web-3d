import { RigidBody } from "@react-three/rapier";

export default function Donut(props) {
    return (
        <RigidBody {...props} colliders={"trimesh"} name="Donut" gravityScale={-2}>
            <mesh>
                <torusGeometry args={[2, 0.7 , 16, 100]} />
                <meshStandardMaterial color={"blue"} />
            </mesh>
        </RigidBody>
    )
}