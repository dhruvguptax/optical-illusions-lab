import { useRef, useEffect } from 'react'

function HermannGrid() {
    const canvasRef = useRef(null)

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return
        const ctx = canvas.getContext('2d')
        const w = canvas.width
        const h = canvas.height

        ctx.fillStyle = '#0f0f1a'
        ctx.fillRect(0, 0, w, h)

        const squareSize = 70
        const gapSize = 14
        const cellSize = squareSize + gapSize
        const padding = 25

        const cols = Math.floor((w - padding * 2) / cellSize)
        const rows = Math.floor((h - padding * 2) / cellSize)
        const startX = (w - cols * cellSize + gapSize) / 2
        const startY = (h - rows * cellSize + gapSize) / 2

        ctx.fillStyle = 'rgba(255, 255, 255, 0.85)'
        for (let row = 0; row < rows; row++) {
            const y = startY + row * cellSize
            ctx.fillRect(startX, y + squareSize, cols * cellSize - gapSize, gapSize)
        }
        for (let col = 0; col < cols; col++) {
            const x = startX + col * cellSize
            ctx.fillRect(x + squareSize, startY, gapSize, rows * cellSize - gapSize)
        }

        ctx.fillStyle = '#111111'
        for (let row = 0; row < rows; row++) {
            for (let col = 0; col < cols; col++) {
                const x = startX + col * cellSize
                const y = startY + row * cellSize
                ctx.fillRect(x, y, squareSize, squareSize)
            }
        }
    }, [])

    return (
        <div className="flex flex-col items-center gap-6">
            <canvas
                ref={canvasRef}
                width={540}
                height={540}
                className="rounded-2xl border border-white/10 max-w-full h-auto"
            />
        </div>
    )
}

export default HermannGrid
