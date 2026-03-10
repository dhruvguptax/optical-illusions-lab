import { motion } from 'framer-motion'

function Slider({ label, value, onChange, min = 0, max = 100, step = 1, color = 'cyan' }) {
    const colorMap = {
        cyan: 'from-neon-cyan to-cyan-400',
        violet: 'from-neon-violet to-purple-400',
        pink: 'from-neon-pink to-pink-400',
        emerald: 'from-neon-emerald to-emerald-400',
        amber: 'from-neon-amber to-amber-400',
    }

    const accentMap = {
        cyan: '#00f0ff',
        violet: '#a855f7',
        pink: '#f472b6',
        emerald: '#34d399',
        amber: '#fbbf24',
    }

    return (
        <motion.div
            className="flex flex-col gap-2"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
        >
            <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-300">{label}</span>
                <span
                    className="text-sm font-bold tabular-nums"
                    style={{ color: accentMap[color] }}
                >
                    {typeof value === 'number' ? value.toFixed(step < 1 ? 1 : 0) : value}
                </span>
            </div>
            <input
                type="range"
                min={min}
                max={max}
                step={step}
                value={value}
                onChange={(e) => onChange(parseFloat(e.target.value))}
                className="w-full h-2 rounded-full appearance-none cursor-pointer"
                style={{
                    background: `linear-gradient(to right, ${accentMap[color]} ${((value - min) / (max - min)) * 100}%, rgba(255,255,255,0.1) ${((value - min) / (max - min)) * 100}%)`,
                    accentColor: accentMap[color],
                }}
            />
        </motion.div>
    )
}

export default Slider
