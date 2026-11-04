export default function Avatar(props) {
    return (
        <mesh {...props}>
            <capsuleGeometry args={[0.5, 1]} />
            <meshStandardMaterial color={"orange"} />
        </mesh>
    )
}