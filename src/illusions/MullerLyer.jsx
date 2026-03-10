import { useRef, useEffect } from 'react'

function MullerLyer() {
    const canvasRef = useRef(null)

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return
        const ctx = canvas.getContext('2d')
        const w = canvas.width
        const h = canvas.height

        ctx.fillStyle = '#0f0f1a'
        ctx.fillRect(0, 0, w, h)

        const lineLen = 280
        const arrowLen = 50
        const arrowAngle = Math.PI / 6
        const midX = w / 2
        const y1 = h * 0.35
        const y2 = h * 0.65

        const x1 = midX - lineLen / 2
        const x2 = midX + lineLen / 2

        ctx.strokeStyle = '#00f0ff'
        ctx.lineWidth = 3
        ctx.lineCap = 'round'

        ctx.beginPath()
        ctx.moveTo(x1, y1)
        ctx.lineTo(x2, y1)
        ctx.stroke()

        const drawArrow = (x, y, pointsOutward) => {
            const dir = pointsOutward ? 1 : -1
            const dx1 = dir * arrowLen * Math.cos(arrowAngle)
            const dy1 = arrowLen * Math.sin(arrowAngle)

            ctx.beginPath()
            ctx.moveTo(x + dx1, y - dy1)
            ctx.lineTo(x, y)
            ctx.lineTo(x + dx1, y + dy1)
            ctx.stroke()
        }

        drawArrow(x1, y1, false)
        drawArrow(x2, y1, true)

        ctx.strokeStyle = '#a855f7'
        ctx.beginPath()
        ctx.moveTo(x1, y2)
        ctx.lineTo(x2, y2)
        ctx.stroke()

        drawArrow(x1, y2, true)
        drawArrow(x2, y2, false)

        ctx.fillStyle = 'rgba(255, 255, 255, 0.4)'
        ctx.font = '14px Inter, system-ui, sans-serif'
        ctx.textAlign = 'center'

        ctx.fillStyle = '#00f0ff'
        ctx.fillText('Line A', midX, y1 - 20)

        ctx.fillStyle = '#a855f7'
        ctx.fillText('Line B', midX, y2 - 20)

        ctx.fillStyle = 'rgba(255, 255, 255, 0.25)'
        ctx.font = '13px Inter, system-ui, sans-serif'
        ctx.fillText('Both lines are exactly the same length', midX, h - 30)
    }, [])

    return (
        <div className="flex flex-col items-center gap-6">
            <canvas
                ref={canvasRef}
                width={540}
                height={380}
                className="rounded-2xl border border-white/10 max-w-full h-auto"
            />
        </div>
    )
}

export default MullerLyer
