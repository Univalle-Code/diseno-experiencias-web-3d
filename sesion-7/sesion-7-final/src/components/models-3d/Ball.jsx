import { RigidBody } from "@react-three/rapier";
import { useCallback, useEffect, useRef } from "react";

export default function Ball(props) {
    const rigidBody = useRef(null);

    const handleBall = useCallback((e) => {
        if (rigidBody.current) {
            // A one-off "push"
            //rigidBody.current.applyImpulse({ x: 20, y: 0, z: -20 }, true);

            // A continuous force
            //rigidBody.current.addForce({ x: 0, y: 10, z: 0 }, true);

            // A one-off torque rotation
            rigidBody.current.applyTorqueImpulse({ x: 10, y: 10, z: 0 }, true);

            // A continuous torque
            //rigidBody.current.addTorque({ x: 0, y: 10, z: 0 }, true);
        }
    }, []);

    return (
        <RigidBody ref={rigidBody} colliders="ball" name="Ball" type="kinematicPosition">
            <mesh {...props} onClick={(e) => handleBall(e)}>
                <sphereGeometry args={[1, 32, 32]} />
                <meshStandardMaterial color={"yellow"} />
            </mesh>
        </RigidBody>
    )
}