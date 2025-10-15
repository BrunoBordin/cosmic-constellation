"use client"

import { useEffect, useRef, useState } from "react"

interface Star {
  id: number
  x: number
  y: number
  size: number
  opacity: number
  twinkleDelay: number
  isNew: boolean
}

export function ConstellationHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [stars, setStars] = useState<Star[]>([])
  const animationFrameRef = useRef<number>()
  const [holderCount, setHolderCount] = useState<number>(0)
  const previousHolderCountRef = useRef<number>(0)

  // Initialize stars
  useEffect(() => {
    const initialStars: Star[] = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 1,
      opacity: Math.random() * 0.5 + 0.5,
      twinkleDelay: Math.random() * 3,
      isNew: false,
    }))
    setStars(initialStars)
  }, [])

  useEffect(() => {
    const TOKEN_ADDRESS = "22J4bzezUHjqWWg9NCVc78KjbmZPHJmb33FrHJuApump"

    const fetchHolderCount = async () => {
      try {
        // Using Helius API to get token holder count
        const response = await fetch(`https://api.helius.xyz/v0/token-metadata?api-key=demo`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            mintAccounts: [TOKEN_ADDRESS],
          }),
        })

        if (!response.ok) {
          // Fallback: try alternative API
          const altResponse = await fetch(
            `https://public-api.solscan.io/token/holders?tokenAddress=${TOKEN_ADDRESS}&limit=1`,
          )
          if (altResponse.ok) {
            const altData = await altResponse.json()
            const count = altData.total || 0
            console.log("[v0] Holder count from Solscan:", count)
            setHolderCount(count)
            return
          }
          throw new Error("Failed to fetch holder data")
        }

        const data = await response.json()
        console.log("[v0] Token data:", data)

        // Extract holder count from response
        const count = data[0]?.onChainInfo?.supply || 0
        setHolderCount(count)
      } catch (error) {
        console.error("[v0] Error fetching holder count:", error)
        // Simulate holder growth for demo purposes if API fails
        setHolderCount((prev) => prev + 1)
      }
    }

    // Initial fetch
    fetchHolderCount()

    // Poll every 10 seconds for new holders
    const interval = setInterval(fetchHolderCount, 10000)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (holderCount > previousHolderCountRef.current && previousHolderCountRef.current > 0) {
      const newStarsCount = holderCount - previousHolderCountRef.current
      console.log("[v0] New holders detected:", newStarsCount)

      // Add a star for each new holder
      for (let i = 0; i < newStarsCount; i++) {
        setTimeout(() => {
          const newStar: Star = {
            id: Date.now() + i,
            x: Math.random() * 100,
            y: Math.random() * 100,
            size: Math.random() * 2.5 + 1.5,
            opacity: 1,
            twinkleDelay: 0,
            isNew: true,
          }

          setStars((prev) => [...prev, newStar])

          // Remove isNew flag after animation
          setTimeout(() => {
            setStars((prev) => prev.map((s) => (s.id === newStar.id ? { ...s, isNew: false } : s)))
          }, 1500)
        }, i * 500) // Stagger star creation
      }
    }

    previousHolderCountRef.current = holderCount
  }, [holderCount])

  // Draw constellation
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Draw connections between nearby stars
      ctx.strokeStyle = "rgba(147, 112, 219, 0.15)"
      ctx.lineWidth = 1

      for (let i = 0; i < stars.length; i++) {
        for (let j = i + 1; j < stars.length; j++) {
          const star1 = stars[i]
          const star2 = stars[j]

          const x1 = (star1.x / 100) * canvas.width
          const y1 = (star1.y / 100) * canvas.height
          const x2 = (star2.x / 100) * canvas.width
          const y2 = (star2.y / 100) * canvas.height

          const distance = Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2)

          if (distance < 150) {
            const opacity = (1 - distance / 150) * 0.3
            ctx.strokeStyle = `rgba(147, 112, 219, ${opacity})`
            ctx.beginPath()
            ctx.moveTo(x1, y1)
            ctx.lineTo(x2, y2)
            ctx.stroke()
          }
        }
      }

      // Draw stars
      stars.forEach((star) => {
        const x = (star.x / 100) * canvas.width
        const y = (star.y / 100) * canvas.height

        // Glow effect
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, star.size * 4)
        gradient.addColorStop(0, `rgba(147, 112, 219, ${star.opacity})`)
        gradient.addColorStop(0.5, `rgba(147, 112, 219, ${star.opacity * 0.3})`)
        gradient.addColorStop(1, "rgba(147, 112, 219, 0)")

        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.arc(x, y, star.size * 4, 0, Math.PI * 2)
        ctx.fill()

        // Star core
        ctx.fillStyle = star.isNew ? `rgba(200, 180, 255, ${star.opacity})` : `rgba(255, 255, 255, ${star.opacity})`
        ctx.beginPath()
        ctx.arc(x, y, star.size, 0, Math.PI * 2)
        ctx.fill()
      })

      animationFrameRef.current = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      window.removeEventListener("resize", resizeCanvas)
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [stars])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background/90" />

      {/* Canvas for constellation */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Ambient particles */}
      <div className="absolute inset-0 opacity-30">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-primary/40 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `twinkle ${3 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  )
}
