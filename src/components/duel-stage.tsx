"use client"

import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { LoadingScreen } from "@/components/loading-screen"
import { useSite } from "@/components/site-provider"

/** The robot fight behind the page. Scrolling down plays it, scrolling up
    turns back time. Elements with data-duel say which moment belongs to them. */
export function DuelStage({ children }: { children: React.ReactNode }) {
  const { t } = useSite()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const readingRef = useRef<{ section: Element; top: number } | null>(null)
  const [ready, setReady] = useState(false)
  // From 0 to 100, or null when the robots will not come
  const [progress, setProgress] = useState<number | null>(0)
  const [watching, setWatching] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    const content = contentRef.current
    if (!canvas || !content) return
    const giveUp = () => setProgress(null)
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return giveUp()
    const { deviceMemory = 8, connection } = navigator as Navigator & {
      deviceMemory?: number
      connection?: { saveData?: boolean }
    }
    if (deviceMemory < 4 || connection?.saveData) return giveUp()

    type Duel = Awaited<ReturnType<typeof import("@/lib/duel/scene").createDuel>>
    let duel: Duel | null = null
    let removed = false
    let frame = 0
    let last = 0
    let shown = -1
    let rewind = 0
    let quality = 1
    let slow = 0
    let marks: [scroll: number, time: number][] = []

    const measure = () => {
      const end = document.documentElement.scrollHeight - innerHeight
      const stops = [...content.querySelectorAll<HTMLElement>("[data-duel]")].map(
        (element): [number, number] => {
          const box = element.getBoundingClientRect()
          return [
            box.top + scrollY + box.height / 2 - innerHeight / 2,
            Number(element.dataset.duel),
          ]
        },
      )
      marks = [[0, 0], ...stops, [Math.max(end, 1), 1]]
    }
    const timeAt = (scroll: number) => {
      const next = marks.findIndex(([place]) => place >= scroll)
      if (next < 1) return next === 0 ? 0 : 1
      const [from, start] = marks[next - 1]
      const [to, finish] = marks[next]
      return start + ((finish - start) * (scroll - from)) / (to - from)
    }

    const render = (now: number) => {
      frame = 0
      if (!duel) return
      const step = Math.min((now - last) / 16.7, 4)
      last = now
      // Draws fewer pixels on a device that keeps missing frames
      slow = Math.max(slow + (step > 1.35 ? 1 : -1), 0)
      if (slow > 20 && quality > 0.6) {
        quality -= 0.15
        slow = 0
        duel.resize(quality)
      }
      const target = timeAt(scrollY)
      if (shown < 0) shown = target
      const gap = target - shown
      // Evens out the steps of a mouse wheel, then stops
      shown = Math.abs(gap) < 0.00005 ? target : shown + gap * (1 - 0.87 ** step)
      const turning = gap < -0.0004
      rewind += ((turning ? 1 : 0) - rewind) * (1 - (turning ? 0.84 : 0.95) ** step)
      if (!turning && rewind < 0.01) rewind = 0
      duel.draw(shown, rewind)
      setProgress(100)
      if (shown !== target || rewind > 0) frame = requestAnimationFrame(render)
    }
    const request = () => {
      if (frame) return
      last = performance.now() - 16
      frame = requestAnimationFrame(render)
    }
    const handleResize = () => {
      measure()
      duel?.resize(quality)
      request()
    }
    const handleLost = () => {
      duel = null
      setReady(false)
    }

    import("@/lib/duel/scene")
      .then(({ createDuel }) => {
        if (removed) return null
        setProgress(40)
        return createDuel(canvas, () => setProgress((done) => (done ?? 0) + 25))
      })
      .then((created) => {
        if (removed) return created?.dispose()
        duel = created
        handleResize()
        const section = [...content.querySelectorAll("section[id]")].findLast(
          (element) => element.getBoundingClientRect().top < innerHeight / 2,
        )
        readingRef.current = section ? { section, top: section.getBoundingClientRect().top } : null
        setReady(true)
      })
      // Without WebGL the still picture stays
      .catch(() => {
        if (!removed) giveUp()
      })

    // Opening a job makes the page longer
    const observer = new ResizeObserver(() => {
      measure()
      request()
    })
    observer.observe(content)
    canvas.addEventListener("webglcontextlost", handleLost)
    addEventListener("scroll", request, { passive: true })
    addEventListener("resize", handleResize)
    return () => {
      removed = true
      cancelAnimationFrame(frame)
      observer.disconnect()
      duel?.dispose()
      canvas.removeEventListener("webglcontextlost", handleLost)
      removeEventListener("scroll", request)
      removeEventListener("resize", handleResize)
    }
  }, [])

  // The gaps push the page down when they appear. Someone who is already reading
  // a section, for example after opening a link to it, stays there.
  useLayoutEffect(() => {
    const reading = readingRef.current
    if (!ready || !reading) return
    const moved = reading.section.getBoundingClientRect().top - reading.top
    scrollBy({ top: moved, behavior: "instant" })
  }, [ready])

  return (
    <>
      <LoadingScreen progress={progress} />
      <div
        className="duel"
        data-loading={progress !== null && !ready}
        data-ready={ready}
        data-watching={watching}
      >
        <canvas ref={canvasRef} aria-hidden="true" className="duel-canvas" />
        <div ref={contentRef} className="duel-content" inert={watching}>
          {children}
        </div>
        {ready && (
          <button
            type="button"
            onClick={() => setWatching(!watching)}
            className="fixed bottom-20 end-4 z-40 sm:bottom-6 sm:start-6 sm:end-auto sm:h-12 inline-flex h-11 items-center rounded-[4px] bg-paper px-4 font-display text-sm text-ink transition-colors duration-150 hover:bg-ink hover:text-paper"
          >
            {watching ? t.duel.back : t.duel.watch}
          </button>
        )}
      </div>
    </>
  )
}
