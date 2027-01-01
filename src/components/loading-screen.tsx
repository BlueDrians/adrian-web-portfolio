"use client"

import { useEffect, useRef, useState } from "react"
import { useSite } from "@/components/site-provider"

const COILS = 12

/** One coil of the reactor: a block between two circles, seen from the middle */
const COIL = (() => {
  const point = (radius: number, degrees: number) => {
    const angle = (degrees * Math.PI) / 180
    return `${(Math.sin(angle) * radius).toFixed(2)} ${(-Math.cos(angle) * radius).toFixed(2)}`
  }
  return `M${point(60, -9)} L${point(82, -11)} A82 82 0 0 1 ${point(82, 11)} L${point(60, 9)} A60 60 0 0 0 ${point(60, -9)}Z`
})()

/** Sent when the page comes into view */
export const PAGE_OPENED = "page-opened"
const sayOpened = () => dispatchEvent(new Event(PAGE_OPENED))

/** True while the loading screen covers the page */
export const isPageCovered = () =>
  document.querySelector(".loading-screen")?.checkVisibility() ?? false

// Runs before the first paint. Someone who changes the language or comes back
// from another page of this site has seen the screen, and on a small or
// data-saving device the robots do not load at all.
const SKIP_SCRIPT = `try{var n=navigator,c=n.connection;if(document.referrer.indexOf(location.origin+"/")===0||n.deviceMemory<4||c&&c.saveData)document.documentElement.dataset.noLoading=""}catch(e){}`

/** Covers the page while the robots load. A wrecked robot comes back to life:
    its reactor lights coil by coil with the real steps of the loading, then
    opens onto the page. Progress goes from 0 to 100; null
    means that there is nothing to wait for. */
export function LoadingScreen({ progress }: { progress: number | null }) {
  const { t } = useSite()
  const screenRef = useRef<HTMLDivElement>(null)
  const shownRef = useRef(0)
  const [shown, setShown] = useState(0)
  const [skipped, setSkipped] = useState(false)
  const [gone, setGone] = useState(false)
  const leaving = skipped || progress === null || shown === 100

  // Counts up to the latest step instead of jumping there
  useEffect(() => {
    if (progress === null) return
    let last = performance.now()
    let frame = requestAnimationFrame(function count(now) {
      // The first frame can carry a time from before this effect
      const step = Math.max(now - last, 0) / 16.7
      last = now
      const gap = progress - shownRef.current
      // No faster than two seconds in all, or nobody sees the robot wake up
      const rise = Math.min(gap * (1 - 0.92 ** step) + 0.3 * step, 0.85 * step)
      shownRef.current = Math.min(progress, shownRef.current + rise)
      setShown(Math.floor(shownRef.current))
      if (shownRef.current < progress) frame = requestAnimationFrame(count)
    })
    return () => cancelAnimationFrame(frame)
  }, [progress])

  useEffect(() => {
    if (leaving) sayOpened()
  }, [leaving])

  // Someone who tabs into the page behind the screen wants to be there
  useEffect(() => {
    const handleFocus = (event: FocusEvent) => {
      if (!screenRef.current?.contains(event.target as Node)) setSkipped(true)
    }
    document.addEventListener("focusin", handleFocus)
    return () => document.removeEventListener("focusin", handleFocus)
  }, [])

  if (gone) return null

  return (
    <div
      ref={screenRef}
      className="loading-screen"
      data-leaving={leaving}
      style={{ "--power": shown / 100 } as React.CSSProperties}
      onAnimationEnd={(event) => {
        if (event.target !== event.currentTarget) return
        sayOpened()
        setGone(true)
      }}
    >
      <script dangerouslySetInnerHTML={{ __html: SKIP_SCRIPT }} />
      <div aria-hidden="true" className="loading-robot" />
      <div aria-hidden="true" className="loading-robot loading-robot-on" />
      <svg viewBox="-100 -100 200 200" aria-hidden="true" className="loading-reactor">
        <defs>
          <radialGradient id="reactor-core">
            <stop offset="0" stopColor="#fff" />
            <stop offset="0.45" stopColor="#c9f4ff" />
            <stop offset="1" stopColor="#5fd0f5" />
          </radialGradient>
        </defs>
        <circle r="97" fill="#0c1726" stroke="#3c4d63" strokeWidth="3" />
        <circle r="89" fill="none" stroke="#223249" strokeWidth="6" />
        {Array.from({ length: COILS }, (_, i) => (
          <path
            key={i}
            d={COIL}
            transform={`rotate(${(i * 360) / COILS})`}
            className="loading-coil"
            data-lit={shown >= ((i + 1) / COILS) * 100}
          />
        ))}
        <circle r="50" fill="#101d30" stroke="#3c4d63" strokeWidth="3" />
        <circle r="40" fill="none" stroke="#223249" strokeWidth="5" />
        <g className="loading-core">
          <circle r="40" fill="none" stroke="#8fe6ff" strokeWidth="3" />
          <circle r="29" fill="url(#reactor-core)" />
        </g>
        <path d="M0 -29V-50M25 14.5L43 25M-25 14.5L-43 25" stroke="#3c4d63" strokeWidth="6" />
      </svg>
      <div className="loading-words">
        <div role="progressbar" aria-label={t.loading.label} aria-valuenow={shown}>
          <p className="font-display text-xl font-bold sm:text-2xl">{t.loading.label}</p>
        </div>
        <p className="mt-2 text-lg text-ink-2">{t.loading.wait}</p>
        <button
          type="button"
          onClick={() => setSkipped(true)}
          className="mt-3 inline-flex h-11 items-center px-3 text-ink underline decoration-1 underline-offset-4 hover:decoration-2"
        >
          {t.loading.skip}
        </button>
      </div>
    </div>
  )
}
