import { Canvas } from "@react-three/fiber"
import Ambience from "../../components/Ambience"
import Floor from "../../components/models-3d/Floor"
import { Physics } from "@react-three/rapier"
import { KeyboardControls } from "@react-three/drei"
import CharacterController from "./CharacterController"
// import { Perf } from "r3f-perf"

const keyboardMap = [
    { name: "forward", keys: ["ArrowUp", "KeyW"] },
    { name: "backward", keys: ["ArrowDown", "KeyS"] },
    { name: "leftward", keys: ["ArrowLeft", "KeyA"] },
    { name: "rightward", keys: ["ArrowRight", "KeyD"] },
    { name: "jump", keys: ["Space"] },
    { name: "run", keys: ["Shift"] },
];

const WorldPage = () => {

    return (
        <>
            <Canvas camera={{ position: [0, 2, 5] }}>
                <Ambience />
                <Physics debug>
                    <KeyboardControls map={keyboardMap}>
                        <CharacterController />
                    </KeyboardControls>
                    <Floor rotation-x={-Math.PI * 0.5} />
                </Physics>
                {/* <Perf/> */}
            </Canvas>
        </>

    )
}

export default WorldPage;
