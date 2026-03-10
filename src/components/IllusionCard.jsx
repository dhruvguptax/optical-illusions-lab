import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

function IllusionCard({ id, title, description, accentColor, index }) {
    const glowMap = {
        cyan: 'hover:shadow-neon-cyan border-neon-cyan/20 hover:border-neon-cyan/50',
        violet: 'hover:shadow-neon-violet border-neon-violet/20 hover:border-neon-violet/50',
        pink: 'hover:shadow-neon-pink border-neon-pink/20 hover:border-neon-pink/50',
        emerald: 'hover:shadow-neon-emerald border-neon-emerald/20 hover:border-neon-emerald/50',
        amber: 'hover:shadow-neon-amber border-neon-amber/20 hover:border-neon-amber/50',
    }

    const bgGradientMap = {
        cyan: 'from-cyan-500/10 to-transparent',
        violet: 'from-violet-500/10 to-transparent',
        pink: 'from-pink-500/10 to-transparent',
        emerald: 'from-emerald-500/10 to-transparent',
        amber: 'from-amber-500/10 to-transparent',
    }

    const dotColorMap = {
        cyan: 'bg-neon-cyan',
        violet: 'bg-neon-violet',
        pink: 'bg-neon-pink',
        emerald: 'bg-neon-emerald',
        amber: 'bg-neon-amber',
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
        >
            <Link to={`/illusion/${id}`} id={`illusion-card-${id}`}>
                <div
                    className={`group relative overflow-hidden rounded-2xl border bg-surface-800 p-6 transition-all duration-500 cursor-pointer ${glowMap[accentColor]}`}
                >
                    <div
                        className={`absolute inset-0 bg-gradient-to-br ${bgGradientMap[accentColor]} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                    />
                    <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-4">
                            <div className={`w-3 h-3 rounded-full ${dotColorMap[accentColor]} animate-pulse-slow`} />
                            <h3 className="text-lg font-semibold text-white group-hover:text-white transition-colors">
                                {title}
                            </h3>
                        </div>
                        <p className="text-sm text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                            {description}
                        </p>
                        <div className="mt-4 flex items-center gap-2 text-sm font-medium text-gray-500 group-hover:text-gray-300 transition-colors">
                            <span>Explore</span>
                            <svg
                                className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2}
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                            </svg>
                        </div>
                    </div>
                </div>
            </Link>
        </motion.div>
    )
}

export default IllusionCard
