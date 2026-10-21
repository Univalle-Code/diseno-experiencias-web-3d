import { Canvas } from "@react-three/fiber"
import Ambience from "../../components/Ambience"
import Controls from "../../components/Controls"
import Floor from "../../components/models-3d/Floor"
import Ball from "../../components/models-3d/Ball"
import Avatar from "../../components/models-3d/Avatar"
import { Suspense } from "react"
import { Physics } from "@react-three/rapier"
import Donut from "../../components/models-3d/Donut"

const WorldPage = () => {

    return (
        <>
            <Canvas shadows camera={{ position: [0, 10, 8] }}>
                <Ambience />
                <Controls />
                <Suspense>
                    <Physics gravity={[0, -9.8, 0]} debug>
                        <Floor rotation-x={-Math.PI * 0.3} />
                        <Ball position-y={4} />
                        <Donut position={[1, 3, 0]} rotation-x={-Math.PI * 0.5}/>
                        <Avatar position={[-2.5, 3, 0]} />
                    </Physics>
                </Suspense>
            </Canvas>
        </>
    )
}

export default WorldPage;
