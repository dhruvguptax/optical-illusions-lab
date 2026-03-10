import { motion } from 'framer-motion'

function Ebbinghaus() {
    const centerRadius = 28
    const largeSurroundRadius = 42
    const smallSurroundRadius = 12
    const surroundCount = 6
    const largeSpacing = 85
    const smallSpacing = 52

    const renderSurrounding = (cx, cy, surroundR, dist) => {
        const circles = []
        for (let i = 0; i < surroundCount; i++) {
            const angle = (i / surroundCount) * Math.PI * 2 - Math.PI / 2
            const x = cx + Math.cos(angle) * dist
            const y = cy + Math.sin(angle) * dist
            circles.push(
                <motion.circle
                    key={i}
                    cx={x}
                    cy={y}
                    r={surroundR}
                    fill="rgba(168, 85, 247, 0.25)"
                    stroke="rgba(168, 85, 247, 0.5)"
                    strokeWidth="1.5"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.3 + i * 0.08, duration: 0.4 }}
                />
            )
        }
        return circles
    }

    return (
        <div className="flex flex-col items-center gap-6">
            <svg
                viewBox="0 0 620 320"
                className="w-full max-w-2xl rounded-2xl border border-white/10 bg-surface-800"
                style={{ aspectRatio: '620/320' }}
            >
                {renderSurrounding(170, 155, largeSurroundRadius, largeSpacing)}
                <motion.circle
                    cx={170}
                    cy={155}
                    r={centerRadius}
                    fill="rgba(168, 85, 247, 0.85)"
                    stroke="#a855f7"
                    strokeWidth="2"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.1, duration: 0.4, type: 'spring' }}
                />

                {renderSurrounding(450, 155, smallSurroundRadius, smallSpacing)}
                <motion.circle
                    cx={450}
                    cy={155}
                    r={centerRadius}
                    fill="rgba(168, 85, 247, 0.85)"
                    stroke="#a855f7"
                    strokeWidth="2"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.1, duration: 0.4, type: 'spring' }}
                />

                <text x={170} y={290} textAnchor="middle" fill="#555" fontSize="13" fontFamily="Inter, sans-serif">
                    Group A
                </text>
                <text x={450} y={290} textAnchor="middle" fill="#555" fontSize="13" fontFamily="Inter, sans-serif">
                    Group B
                </text>
            </svg>
        </div>
    )
}

export default Ebbinghaus
