import { Routes, Route } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Landing from './pages/Landing'
import IllusionPage from './pages/IllusionPage'

function App() {
    return (
        <div className="min-h-screen bg-surface-900">
            <AnimatePresence mode="wait">
                <Routes>
                    <Route path="/" element={<Landing />} />
                    <Route path="/illusion/:id" element={<IllusionPage />} />
                </Routes>
            </AnimatePresence>
        </div>
    )
}

export default App
