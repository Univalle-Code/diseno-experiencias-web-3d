import { Sky, Cloud, Sparkles } from "@react-three/drei"

const Ambience = () => {

    return (
        <>
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 10]} intensity={1} />
        </>
    )
}

export default Ambience