import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

function BackButton() {
    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
        >
            <Link
                to="/"
                className="inline-flex items-center gap-2 text-gray-400 hover:text-neon-cyan transition-colors duration-300 group"
            >
                <svg
                    className="w-5 h-5 transform group-hover:-translate-x-1 transition-transform"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
                <span className="text-sm font-medium">Back to Lab</span>
            </Link>
        </motion.div>
    )
}

export default BackButton
