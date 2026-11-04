import { useKeyboardControls } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { Ecctrl } from "ecctrl";
import { EcctrlCameraControls } from "ecctrl/camera";
import { useRef } from "react";
import Avatar from "../../components/models-3d/Avatar";

const CharacterController = () => {
    const ecctrlRef = useRef(null);
    const cameraControlsRef = useRef(null);
    const [, getKeys] = useKeyboardControls();

    useFrame(() => {
        if (!ecctrlRef.current) return;

        ecctrlRef.current.setMovement(getKeys());

        if (cameraControlsRef.current) {
            const target = ecctrlRef.current.currPos;
            cameraControlsRef.current.moveTo(target.x, target.y, target.z, true);
        }
    });

    return (
        <>
            <Ecctrl
                ref={ecctrlRef}
                capsuleHalfHeight={0.5}
                capsuleRadius={0.5}
                position={[0, 2, 0]}
            >
                <Avatar />
            </Ecctrl>
            <EcctrlCameraControls
                ref={cameraControlsRef}
                makeDefault
                smoothTime={0.1}
            />
        </>
    );
};

export default CharacterController;
