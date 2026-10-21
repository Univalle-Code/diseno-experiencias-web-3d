import { Canvas } from "@react-three/fiber"
import Ambience from "../../components/Ambience"
import Controls from "../../components/Controls"
import Floor from "../../components/models-3d/Floor"
import Ball from "../../components/models-3d/Ball"

const WorldPage = () => {

    return (
        <>
            <Canvas shadows camera={{ position: [0, 1, 5] }}>
                <Ambience />
                <Controls />
                <Floor rotation-x={-Math.PI * 0.5} />
                <Ball position-y={2} />
            </Canvas>
        </>

    )
}

export default WorldPage;
