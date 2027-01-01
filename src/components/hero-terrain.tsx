"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"

/** Bromo, Batok and Semeru as a 3D model. The camera flies over them on scroll. */
export function HeroTerrain() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const hero = canvas?.closest<HTMLElement>(".hero")
    const track = hero?.parentElement
    if (!canvas || !hero || !track) return
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
    // Weak devices and visitors who save data keep the still picture
    const { deviceMemory = 8, connection } = navigator as Navigator & {
      deviceMemory?: number
      connection?: { saveData?: boolean }
    }
    if (deviceMemory < 4 || connection?.saveData) return

    type TerrainScene = Awaited<
      ReturnType<typeof import("@/lib/terrain-scene").createTerrainScene>
    >
    let scene: TerrainScene | null = null
    let removed = false
    let frame = 0
    let shown = 0

    const render = () => {
      frame = 0
      if (!scene) return
      // The hero holds still for the extra height of its track, then scrolls away
      const held = track.offsetHeight - hero.offsetHeight
      const distance = held + hero.offsetHeight * 0.6
      const target = Math.min(Math.max(scrollY / distance, 0), 1)
      // Evens out the steps of a mouse wheel, then stops
      shown = Math.abs(target - shown) < 0.0005 ? target : shown + (target - shown) * 0.18
      // At rest the still picture is the same view, so there is nothing to draw
      canvas.style.visibility = shown > 0 ? "visible" : "hidden"
      if (shown > 0) scene.draw(shown)
      if (shown !== target) request()
    }
    const request = () => {
      if (!frame) frame = requestAnimationFrame(render)
    }
    const handleResize = () => {
      scene?.resize()
      request()
    }
    const handleLost = () => {
      scene = null
      canvas.style.visibility = "hidden"
    }

    // Three.js and the terrain load after the page itself
    import("@/lib/terrain-scene")
      .then(({ createTerrainScene }) => (removed ? null : createTerrainScene(canvas)))
      .then((created) => {
        if (removed) return created?.dispose()
        scene = created
        handleResize()
      })
      .catch(() => {
        // Without WebGL or the terrain files the still picture stays
      })

    canvas.addEventListener("webglcontextlost", handleLost)
    addEventListener("scroll", request, { passive: true })
    addEventListener("resize", handleResize)

    return () => {
      removed = true
      cancelAnimationFrame(frame)
      scene?.dispose()
      canvas.removeEventListener("webglcontextlost", handleLost)
      removeEventListener("scroll", request)
      removeEventListener("resize", handleResize)
    }
  }, [])

  return (
    <>
      <Image
        src="/images/bromo-sunrise-3d.jpg"
        alt="Sunrise over Mount Batok, the Bromo crater and Mount Semeru in East Java, drawn from elevation data"
        width={1440}
        height={1152}
        preload
        sizes="max(100vw, 1180px)"
        className="hero-photo hero-terrain"
      />
      <canvas ref={canvasRef} aria-hidden="true" className="hero-photo hero-terrain invisible" />
    </>
  )
}
