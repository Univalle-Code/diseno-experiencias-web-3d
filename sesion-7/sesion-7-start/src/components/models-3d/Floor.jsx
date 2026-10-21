export default function Floor(props) {
    return (
        <mesh {...props}>
            <planeGeometry args={[10, 10]} />
            <meshStandardMaterial color={"orange"} />
        </mesh>
    )
}