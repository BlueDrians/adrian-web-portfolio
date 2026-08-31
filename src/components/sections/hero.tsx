"use client"

import * as React from "react"
import { useEffect, useRef, useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import {
  ChevronDown,
  Download,
  Mail,
  ArrowRight,
} from "lucide-react"
import { PERSONAL_INFO, HERO_STATS } from "@/lib/data"

export default function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  // =========================
  // BACKGROUND CANVAS
  // =========================
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationFrameId: number
    let width = window.innerWidth
    let height = window.innerHeight

    const resizeCanvas = () => {
      width = window.innerWidth
      height = window.innerHeight

      canvas.width = width
      canvas.height = height
    }

    resizeCanvas()

    const nodes: {
      x: number
      y: number
      vx: number
      vy: number
      radius: number
      color: string
    }[] = []

    const numNodes = Math.floor((width * height) / 15000)

    const colors = ["#4285F4", "#00C9FF"]

    for (let i = 0; i < numNodes; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 2 + 1,
        color: colors[Math.floor(Math.random() * colors.length)],
      })
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)

      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i]

        node.x += node.vx
        node.y += node.vy

        if (node.x < 0 || node.x > width) {
          node.vx *= -1
        }

        if (node.y < 0 || node.y > height) {
          node.vy *= -1
        }

        // Node
        ctx.beginPath()
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2)
        ctx.fillStyle = node.color
        ctx.fill()

        // Connection
        for (let j = i + 1; j < nodes.length; j++) {
          const node2 = nodes[j]

          const dx = node.x - node2.x
          const dy = node.y - node2.y
          const dist = Math.sqrt(dx * dx + dy * dy)

          if (dist < 150) {
            ctx.beginPath()
            ctx.moveTo(node.x, node.y)
            ctx.lineTo(node2.x, node2.y)

            ctx.strokeStyle = `rgba(66, 133, 244, ${
              1 - dist / 150
            })`

            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        }
      }

      animationFrameId = requestAnimationFrame(draw)
    }

    draw()

    window.addEventListener("resize", resizeCanvas)

    return () => {
      window.removeEventListener("resize", resizeCanvas)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  // =========================
  // ROLE CYCLING
  // =========================
  const roles = [
    "Cloud Architect",
    "Cloud Engineer",
    "GCP Certified",
    "Big Data & AI Solutions Enthusiast",
  ]

  const [currentRole, setCurrentRole] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length)
    }, 3000)

    return () => clearInterval(interval)
  }, [roles.length])

  // =========================
  // MOTION
  // =========================
  const container = {
    hidden: {
      opacity: 0,
    },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const item = {
    hidden: {
      opacity: 0,
      y: 20,
    },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  }

  return (
    <section
      className="
        relative
        min-h-[100svh]
        overflow-hidden
        bg-[var(--color-bg-deep)]
        text-[var(--color-text-primary)]
      "
    >
      {/* Background */}
      <canvas
        ref={canvasRef}
        className="
          pointer-events-none
          absolute
          inset-0
          z-0
          opacity-30
        "
      />

      {/* Content */}
      <div className="relative z-10 flex min-h-[100svh] flex-col">

        {/* =========================
            HERO MAIN CONTENT
        ========================= */}
        <div
          className="
            flex
            flex-1
            items-center
            justify-center
            px-4
            pb-10
            pt-28
            sm:px-6
            lg:px-8
          "
        >
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="
              flex
              w-full
              max-w-5xl
              flex-col
              items-center
              text-center
            "
          >

            {/* Badge */}
            <motion.div
              variants={item}
              className="mb-6"
            >
              <Badge
                variant="outline"
                className="
                  glass
                  rounded-full
                  border-[var(--color-border)]
                  px-4
                  py-1.5
                  text-sm
                  text-[var(--color-text-primary)]
                "
              >
                <span className="mr-2">😸</span>
                An Ordinary Person!
              </Badge>
            </motion.div>

            {/* Heading */}
            <motion.div
              variants={item}
              className="mb-7 w-full"
            >
              <h1
                className="
                  mb-3
                  text-xl
                  font-medium
                  text-[var(--color-text-primary)]
                  sm:text-2xl
                  md:text-3xl
                "
              >
                Hello, I'm
              </h1>

              <div className="mb-5 w-full">
                <span
                  className="
                    block
                    break-words
                    bg-gradient-to-r
                    from-[#4285F4]
                    via-[#00C9FF]
                    to-[#6C63FF]
                    bg-clip-text
                    px-2
                    text-5xl
                    font-bold
                    tracking-tight
                    text-transparent
                    sm:text-6xl
                    md:text-7xl
                    lg:text-8xl
                  "
                >
                  {PERSONAL_INFO.name}
                </span>
              </div>

              {/* Role */}
              <div
                className="
                  flex
                  min-h-[52px]
                  items-center
                  justify-center
                  overflow-hidden
                  px-2
                  md:min-h-[68px]
                "
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentRole}
                    initial={{
                      opacity: 0,
                      y: 20,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    exit={{
                      opacity: 0,
                      y: -20,
                    }}
                    transition={{
                      duration: 0.5,
                    }}
                    className="
                      text-2xl
                      font-bold
                      text-[var(--color-text-primary)]
                      sm:text-3xl
                      md:text-5xl
                    "
                  >
                    {roles[currentRole]}
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Description */}
            <motion.p
              variants={item}
              className="
                mb-10
                max-w-2xl
                px-2
                text-base
                leading-relaxed
                text-[var(--color-text-secondary)]
                sm:text-lg
                md:text-xl
              "
            >
              You can scroll to the bottom. If you find
              something interesting, please let me know.
            </motion.p>

            {/* CTA */}
            <motion.div
              variants={item}
              className="
                flex
                flex-wrap
                justify-center
                gap-3
                sm:gap-4
              "
            >
              {/* Projects */}
              <Button
                asChild
                size="lg"
                className="rounded-full px-6"
              >
                <a href="#projects">
                  View Projects
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>

              {/* Resume */}
              <Button
                asChild
                variant="outline"
                size="lg"
                className="
                  glass
                  rounded-full
                  border-[var(--color-border)]
                  px-6
                  text-[var(--color-text-primary)]
                  hover:bg-[var(--color-bg-elevated)]
                "
              >
                <a
                  href="/AdrianMY_Resume.pdf"
                  download="AdrianMY_Resume.pdf"
                >
                  <Download className="mr-2 h-4 w-4" />
                  Download Resume
                </a>
              </Button>

              {/* Contact */}
              <Button
                asChild
                variant="ghost"
                size="lg"
                className="
                  rounded-full
                  px-6
                  text-[var(--color-text-primary)]
                  hover:bg-[var(--color-bg-elevated)]
                "
              >
                <a href="#contact">
                  <Mail className="mr-2 h-4 w-4" />
                  Contact Me
                </a>
              </Button>
            </motion.div>
          </motion.div>
        </div>

        {/* =========================
            SCROLL DOWN
        ========================= */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: 1,
            duration: 1,
          }}
          className="
            flex
            flex-col
            items-center
            justify-center
            pb-5
          "
        >
          <span
            className="
              mb-1
              text-xs
              text-[var(--color-text-muted)]
            "
          >
            Scroll Down
          </span>

          <motion.div
            animate={{
              y: [0, 6, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 2,
            }}
          >
            <ChevronDown
              className="h-5 w-5 text-[#4285F4]"
            />
          </motion.div>
        </motion.div>

        {/* =========================
            STATS
        ========================= */}
        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.8,
            duration: 0.6,
          }}
          className="w-full px-4 pb-5 sm:px-6 lg:px-8 lg:pb-7"
        >
          <div className="mx-auto max-w-7xl">
            <Card
              className="
                glass
                rounded-2xl
                border-[var(--color-border)]
                p-3
                shadow-2xl
                sm:p-4
                md:p-5
              "
            >
              <div
                className="
                  grid
                  grid-cols-2
                  md:grid-cols-4
                  md:divide-x
                  md:divide-[var(--color-border)]
                "
              >
                {HERO_STATS.map((stat, index) => (
                  <div
                    key={index}
                    className="
                      flex
                      flex-col
                      items-center
                      justify-center
                      px-3
                      py-4
                      text-center
                      sm:px-4
                    "
                  >
                    <span
                      className="
                        bg-gradient-to-r
                        from-[#4285F4]
                        to-[#00C9FF]
                        bg-clip-text
                        text-2xl
                        font-bold
                        text-transparent
                        md:text-3xl
                      "
                    >
                      {stat.value}
                    </span>

                    <span
                      className="
                        mt-1
                        text-xs
                        text-[var(--color-text-secondary)]
                        md:text-sm
                      "
                    >
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </motion.div>

      </div>
    </section>
  )
}