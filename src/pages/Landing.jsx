import { motion } from 'framer-motion'
import IllusionCard from '../components/IllusionCard'
import { illusionList } from '../illusions/registry'

function Landing() {
    return (
        <motion.div
            className="min-h-screen px-4 py-12 sm:px-6 lg:px-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="max-w-6xl mx-auto">
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                >
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-6">
                        <div className="w-2 h-2 rounded-full bg-neon-cyan animate-pulse" />
                        <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                            Interactive Perception Playground
                        </span>
                    </div>
                    <h1 className="text-5xl sm:text-7xl font-black tracking-tight mb-6">
                        <span className="text-white">Optical </span>
                        <span className="text-neon-cyan glow-text-cyan">Illusion</span>
                        <br />
                        <span className="text-white">Lab</span>
                    </h1>
                    <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
                        Explore how your brain interprets visual information. Interact with classic
                        optical illusions using real-time controls and discover why your eyes can
                        deceive you.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {illusionList.map((illusion, index) => (
                        <IllusionCard
                            key={illusion.id}
                            id={illusion.id}
                            title={illusion.title}
                            description={illusion.description}
                            accentColor={illusion.accentColor}
                            index={index}
                        />
                    ))}
                </div>

                <motion.div
                    className="text-center mt-16 text-sm text-gray-600"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                >
                    Built with React &bull; Completely runs in your browser
                </motion.div>
            </div>
        </motion.div>
    )
}

export default Landing
