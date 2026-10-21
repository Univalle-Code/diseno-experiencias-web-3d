import { RigidBody } from "@react-three/rapier";
import { useState } from "react";

export default function Floor(props) {
    const [isAsleep, setIsAsleep] = useState(false);

    return (
        <RigidBody
        friction={2}
            onSleep={() => setIsAsleep(true)}
            onWake={() => setIsAsleep(false)}
            name="Floor"
            onCollisionEnter={({ manifold, target, other }) => {
                console.log(
                    "Collision at world position ",
                    manifold.solverContactPoint(0)
                );

                if (other.rigidBodyObject) {
                    console.log(
                        // this rigid body's Object3D
                        target.rigidBodyObject.name,
                        " collided with ",
                        // the other rigid body's Object3D
                        other.rigidBodyObject.name
                    );
                }
            }}

            onCollisionExit={
                () => {
                    setIsAsleep(false);
                    console.log("Collision exit");
                }
            }
        >
            <mesh {...props}>
                <planeGeometry args={[10, 10]} />
                <meshStandardMaterial color={"orange"} />
            </mesh>
        </RigidBody>
    )
}