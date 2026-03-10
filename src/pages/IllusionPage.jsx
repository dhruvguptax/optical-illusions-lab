import { useParams, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import BackButton from '../components/BackButton'
import illusions from '../illusions/registry'

function IllusionPage() {
    const { id } = useParams()
    const illusion = illusions[id]

    if (!illusion) {
        return <Navigate to="/" replace />
    }

    const IllusionComponent = illusion.component

    const accentTextMap = {
        cyan: 'text-neon-cyan',
        violet: 'text-neon-violet',
        pink: 'text-neon-pink',
        emerald: 'text-neon-emerald',
        amber: 'text-neon-amber',
    }

    const accentBorderMap = {
        cyan: 'border-neon-cyan/20',
        violet: 'border-neon-violet/20',
        pink: 'border-neon-pink/20',
        emerald: 'border-neon-emerald/20',
        amber: 'border-neon-amber/20',
    }

    return (
        <motion.div
            className="min-h-screen px-4 py-8 sm:px-6 lg:px-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
        >
            <div className="max-w-6xl mx-auto">
                <BackButton />

                <motion.div
                    className="mt-6 mb-8"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                >
                    <h1 className={`text-3xl sm:text-4xl font-bold ${accentTextMap[illusion.accentColor]}`}>
                        {illusion.title}
                    </h1>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    <IllusionComponent />
                </motion.div>

                <motion.div
                    className={`mt-8 p-6 rounded-2xl glass border ${accentBorderMap[illusion.accentColor]}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                >
                    <h2 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                        <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        How it works
                    </h2>
                    <p className="text-gray-400 leading-relaxed">
                        {illusion.description}
                    </p>
                </motion.div>
            </div>
        </motion.div>
    )
}

export default IllusionPage
