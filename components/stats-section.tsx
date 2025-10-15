"use client"

import { useEffect, useState } from "react"
import { Activity, Zap, Globe, Shield } from "lucide-react"

const stats = [
  {
    icon: Activity,
    label: "Transações por Segundo",
    value: 0,
    target: 10000,
    suffix: "+",
    color: "text-primary",
  },
  {
    icon: Zap,
    label: "Tempo de Confirmação",
    value: 0,
    target: 2.5,
    suffix: "s",
    color: "text-secondary",
  },
  {
    icon: Globe,
    label: "Países Alcançados",
    value: 0,
    target: 127,
    suffix: "",
    color: "text-accent",
  },
  {
    icon: Shield,
    label: "Segurança Blockchain",
    value: 0,
    target: 99.9,
    suffix: "%",
    color: "text-primary",
  },
]

export function StatsSection() {
  const [animated, setAnimated] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setAnimated(true)
        }
      },
      { threshold: 0.3 },
    )

    const element = document.getElementById("stats-section")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  return (
    <section id="stats-section" className="relative py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            Tecnologia que{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">Transcende</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Nossa infraestrutura blockchain une velocidade, segurança e alcance global
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} animated={animated} delay={index * 100} />
          ))}
        </div>
      </div>
    </section>
  )
}

function StatCard({
  icon: Icon,
  label,
  value,
  target,
  suffix,
  color,
  animated,
  delay,
}: {
  icon: any
  label: string
  value: number
  target: number
  suffix: string
  color: string
  animated: boolean
  delay: number
}) {
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    if (!animated) return

    const duration = 2000
    const steps = 60
    const increment = target / steps
    let current = 0

    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        current += increment
        if (current >= target) {
          setDisplayValue(target)
          clearInterval(interval)
        } else {
          setDisplayValue(current)
        }
      }, duration / steps)

      return () => clearInterval(interval)
    }, delay)

    return () => clearTimeout(timer)
  }, [animated, target, delay])

  return (
    <div className="group relative bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-8 hover:border-primary/50 transition-all duration-300 hover:scale-105">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />

      <div className="relative">
        <Icon className={`w-10 h-10 ${color} mb-4`} />
        <div className="text-4xl font-bold text-foreground mb-2">
          {displayValue.toFixed(target < 10 ? 1 : 0)}
          {suffix}
        </div>
        <div className="text-sm text-muted-foreground">{label}</div>
      </div>
    </div>
  )
}
