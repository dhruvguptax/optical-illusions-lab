import { useRef, useEffect } from 'react'

function CafeWall() {
    const canvasRef = useRef(null)

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return
        const ctx = canvas.getContext('2d')
        const w = canvas.width
        const h = canvas.height

        ctx.fillStyle = '#0a0a0f'
        ctx.fillRect(0, 0, w, h)

        const tileSize = 50
        const mortarHeight = 2
        const rowHeight = tileSize + mortarHeight
        const rows = Math.ceil(h / rowHeight) + 1
        const shiftAmount = tileSize / 2

        for (let row = 0; row < rows; row++) {
            const y = row * rowHeight

            ctx.fillStyle = 'rgba(140, 140, 140, 0.6)'
            ctx.fillRect(0, y + tileSize, w, mortarHeight)

            const offset = (row % 2 === 0) ? 0 : shiftAmount
            const tilesNeeded = Math.ceil(w / tileSize) + 2

            for (let col = -1; col < tilesNeeded; col++) {
                const x = col * tileSize + offset
                const isDark = col % 2 === 0
                ctx.fillStyle = isDark ? '#111111' : '#eeeeee'
                ctx.fillRect(x, y, tileSize, tileSize)
            }
        }
    }, [])

    return (
        <div className="flex flex-col items-center gap-6">
            <canvas
                ref={canvasRef}
                width={540}
                height={500}
                className="rounded-2xl border border-white/10 max-w-full h-auto"
            />
        </div>
    )
}

export default CafeWall
