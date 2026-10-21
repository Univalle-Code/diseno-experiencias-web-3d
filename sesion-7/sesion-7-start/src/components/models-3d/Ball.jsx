export default function Ball(props) {
    return (
        <mesh {...props}>
            <sphereGeometry args={[1, 32, 32]} />
            <meshStandardMaterial color={"yellow"} />
        </mesh>
    )
}