import { useRef, useEffect } from 'react'

function PonzoIllusion() {
    const canvasRef = useRef(null)

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return
        const ctx = canvas.getContext('2d')
        const w = canvas.width
        const h = canvas.height

        ctx.fillStyle = '#0f0f1a'
        ctx.fillRect(0, 0, w, h)

        const midX = w / 2
        const topY = 60
        const bottomY = h - 60
        const topSpread = 40
        const bottomSpread = 200

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)'
        ctx.lineWidth = 3
        ctx.lineCap = 'round'

        ctx.beginPath()
        ctx.moveTo(midX - bottomSpread, bottomY)
        ctx.lineTo(midX - topSpread, topY)
        ctx.stroke()

        ctx.beginPath()
        ctx.moveTo(midX + bottomSpread, bottomY)
        ctx.lineTo(midX + topSpread, topY)
        ctx.stroke()

        const barLen = 120
        const y1 = topY + (bottomY - topY) * 0.25
        const y2 = topY + (bottomY - topY) * 0.72

        ctx.strokeStyle = '#34d399'
        ctx.lineWidth = 5
        ctx.beginPath()
        ctx.moveTo(midX - barLen / 2, y1)
        ctx.lineTo(midX + barLen / 2, y1)
        ctx.stroke()

        ctx.strokeStyle = '#f472b6'
        ctx.lineWidth = 5
        ctx.beginPath()
        ctx.moveTo(midX - barLen / 2, y2)
        ctx.lineTo(midX + barLen / 2, y2)
        ctx.stroke()

        ctx.font = '14px Inter, system-ui, sans-serif'
        ctx.textAlign = 'center'

        ctx.fillStyle = '#34d399'
        ctx.fillText('Line A', midX, y1 - 14)

        ctx.fillStyle = '#f472b6'
        ctx.fillText('Line B', midX, y2 - 14)

        ctx.fillStyle = 'rgba(255, 255, 255, 0.25)'
        ctx.font = '13px Inter, system-ui, sans-serif'
        ctx.fillText('Both lines are exactly the same length', midX, h - 20)
    }, [])

    return (
        <div className="flex flex-col items-center gap-6">
            <canvas
                ref={canvasRef}
                width={540}
                height={480}
                className="rounded-2xl border border-white/10 max-w-full h-auto"
            />
        </div>
    )
}

export default PonzoIllusion
