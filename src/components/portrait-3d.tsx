"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"

/** The About photo with depth. It turns as the page scrolls past and follows
    the mouse. */
export function Portrait3D({ alt }: { alt: string }) {
  const frameRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const box = frameRef.current
    const canvas = canvasRef.current
    const card = canvas?.parentElement
    if (!box || !canvas || !card) return
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return

    type Portrait = Awaited<
      ReturnType<typeof import("@/lib/portrait-scene").createPortraitScene>
    >
    let portrait: Portrait | null = null
    let started = false
    let removed = false
    let visible = false
    let frame = 0
    let shownX = 0
    let shownY = 0
    let mouseX = 0
    let mouseY = 0

    const render = () => {
      frame = 0
      if (!portrait || !visible) return
      const { top, height } = box.getBoundingClientRect()
      const passed = ((top + height / 2) / innerHeight) * 2 - 1
      const limit = (value: number) => Math.min(Math.max(value, -1), 1)
      const x = limit(passed * 0.8 + mouseX * 0.7)
      const y = limit(mouseY * 0.8 - passed * 0.3)
      shownX += (x - shownX) * 0.12
      shownY += (y - shownY) * 0.12
      const moving = Math.abs(x - shownX) + Math.abs(y - shownY) > 0.002
      portrait.draw(shownX, shownY)
      card.style.transform = `rotateY(${shownX * 13}deg) rotateX(${shownY * -7}deg)`
      if (moving) request()
    }
    const request = () => {
      if (!frame && visible) frame = requestAnimationFrame(render)
    }
    const handlePointer = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return
      mouseX = (event.clientX / innerWidth) * 2 - 1
      mouseY = 1 - (event.clientY / innerHeight) * 2
      request()
    }
    const handleResize = () => {
      portrait?.resize()
      request()
    }
    const handleLost = () => {
      portrait = null
      canvas.style.visibility = "hidden"
    }

    const start = async () => {
      started = true
      try {
        const { createPortraitScene } = await import("@/lib/portrait-scene")
        const made = removed ? null : await createPortraitScene(canvas)
        if (removed) return made?.dispose()
        portrait = made
        portrait?.resize()
        portrait?.draw(shownX, shownY)
        canvas.style.visibility = "visible"
        request()
      } catch {
        // Without WebGL the flat picture stays
      }
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        if (visible && !started) start()
        request()
      },
      { rootMargin: "300px" },
    )
    observer.observe(box)
    canvas.addEventListener("webglcontextlost", handleLost)
    addEventListener("scroll", request, { passive: true })
    addEventListener("pointermove", handlePointer, { passive: true })
    addEventListener("resize", handleResize)
    return () => {
      removed = true
      cancelAnimationFrame(frame)
      observer.disconnect()
      portrait?.dispose()
      canvas.removeEventListener("webglcontextlost", handleLost)
      removeEventListener("scroll", request)
      removeEventListener("pointermove", handlePointer)
      removeEventListener("resize", handleResize)
    }
  }, [])

  return (
    <div ref={frameRef} className="[perspective:1100px] max-md:order-last">
      <div className="relative aspect-square w-full overflow-hidden">
        <Image
          src="/images/about-3d/flat.jpg"
          alt={alt}
          width={720}
          height={721}
          sizes="(min-width: 1200px) 474px, (min-width: 768px) 40vw, 90vw"
          className="size-full scale-[1.12] object-cover"
        />
        <canvas ref={canvasRef} aria-hidden="true" className="invisible absolute inset-0 size-full" />
      </div>
    </div>
  )
}
