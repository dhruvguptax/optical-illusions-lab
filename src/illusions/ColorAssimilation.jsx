import { useRef, useEffect } from 'react'

function ColorAssimilation() {
    const canvasRef = useRef(null)

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return
        const ctx = canvas.getContext('2d')
        const w = canvas.width
        const h = canvas.height

        ctx.fillStyle = '#0a0a0f'
        ctx.fillRect(0, 0, w, h)

        const padding = 30
        const gap = 30
        const halfW = (w - padding * 2 - gap) / 2
        const boxH = h - padding * 2

        const leftX = padding
        const rightX = padding + halfW + gap

        ctx.fillStyle = 'rgb(180, 180, 180)'
        ctx.fillRect(leftX, padding, halfW, boxH)
        ctx.fillRect(rightX, padding, halfW, boxH)

        const lineSpacing = 5
        const lineWidth = 2

        ctx.strokeStyle = 'hsl(0, 85%, 55%)'
        ctx.lineWidth = lineWidth
        for (let y = padding; y < padding + boxH; y += lineSpacing) {
            ctx.beginPath()
            ctx.moveTo(leftX, y)
            ctx.lineTo(leftX + halfW, y)
            ctx.stroke()
        }

        ctx.strokeStyle = 'hsl(220, 85%, 55%)'
        ctx.lineWidth = lineWidth
        for (let y = padding; y < padding + boxH; y += lineSpacing) {
            ctx.beginPath()
            ctx.moveTo(rightX, y)
            ctx.lineTo(rightX + halfW, y)
            ctx.stroke()
        }

        ctx.font = 'bold 14px Inter, sans-serif'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'top'

        ctx.fillStyle = 'hsl(0, 85%, 55%)'
        ctx.fillText('Panel A', leftX + halfW / 2, padding + boxH + 10)

        ctx.fillStyle = 'hsl(220, 85%, 55%)'
        ctx.fillText('Panel B', rightX + halfW / 2, padding + boxH + 10)
    }, [])

    return (
        <div className="flex flex-col items-center gap-6">
            <canvas
                ref={canvasRef}
                width={540}
                height={420}
                className="rounded-2xl border border-white/10 max-w-full h-auto"
            />
        </div>
    )
}

export default ColorAssimilation
