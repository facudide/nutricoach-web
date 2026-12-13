// lo mismo que SkeletonList pero para un bloque suelto (un gráfico o un panel)
const SkeletonBlock = ({ className, label }) => {
    return (
        <div role="status">
            <span className="visually-hidden">{label}</span>
            <div className={`skeleton ${className}`} aria-hidden="true"></div>
        </div>
    )
}

export default SkeletonBlock
