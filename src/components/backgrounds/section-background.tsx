"use client"

import * as React from "react"

type BackgroundVariant =
  | "aurora"
  | "grid"
  | "timeline"
  | "orbs"
  | "constellation"
  | "dots"
  | "github"
  | "contact"

interface SectionBackgroundProps {
  variant: BackgroundVariant
  className?: string
}

export function SectionBackground({
  variant,
  className = "",
}: SectionBackgroundProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-0 overflow-hidden ${className}`}
    >
      {/* =====================================================
          ABOUT — AURORA CLOUD
      ===================================================== */}
      {variant === "aurora" && (
        <>
          {/* Blue glow */}
          <div
            className="
              absolute
              -left-40
              -top-32
              h-[520px]
              w-[520px]
              rounded-full
              bg-[#4285F4]/15
              blur-[110px]
              dark:bg-[#4285F4]/20
            "
          />

          {/* Cyan glow */}
          <div
            className="
              absolute
              -right-40
              bottom-[-100px]
              h-[520px]
              w-[520px]
              rounded-full
              bg-[#00C9FF]/12
              blur-[110px]
              dark:bg-[#00C9FF]/16
            "
          />

          {/* Purple center */}
          <div
            className="
              absolute
              left-1/2
              top-1/2
              h-[380px]
              w-[380px]
              -translate-x-1/2
              -translate-y-1/2
              rounded-full
              bg-[#6C63FF]/7
              blur-[120px]
              dark:bg-[#6C63FF]/12
            "
          />

          {/* Top transition line */}
          <div
            className="
              absolute
              inset-x-0
              top-0
              h-px
              bg-gradient-to-r
              from-transparent
              via-[#4285F4]/40
              to-transparent
            "
          />

          {/* Bottom transition */}
          <div
            className="
              absolute
              inset-x-0
              bottom-0
              h-32
              bg-gradient-to-t
              from-[var(--color-bg-deep)]
              to-transparent
            "
          />
        </>
      )}

      {/* =====================================================
          SKILLS — TECH GRID
      ===================================================== */}
      {variant === "grid" && (
        <>
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `
                linear-gradient(
                  rgba(66,133,244,0.08) 1px,
                  transparent 1px
                ),
                linear-gradient(
                  90deg,
                  rgba(66,133,244,0.08) 1px,
                  transparent 1px
                )
              `,
              backgroundSize: "56px 56px",
            }}
          />

          <div
            className="
              absolute
              left-1/2
              top-1/2
              h-[600px]
              w-[600px]
              -translate-x-1/2
              -translate-y-1/2
              rounded-full
              bg-[#4285F4]/8
              blur-[150px]
            "
          />

          {/* Grid fade */}
          <div
            className="
              absolute
              inset-0
              bg-gradient-to-b
              from-transparent
              via-transparent
              to-[var(--color-bg-deep)]
            "
          />
        </>
      )}

      {/* =====================================================
          EXPERIENCE — TIMELINE GLOW
      ===================================================== */}
      {variant === "timeline" && (
        <>
          {/* Center glow */}
          <div
            className="
              absolute
              left-1/2
              top-1/2
              h-[850px]
              w-[300px]
              -translate-x-1/2
              -translate-y-1/2
              rounded-full
              bg-[#4285F4]/8
              blur-[120px]
            "
          />

          {/* Vertical light */}
          <div
            className="
              absolute
              left-1/2
              top-0
              h-full
              w-px
              -translate-x-1/2
              bg-gradient-to-b
              from-transparent
              via-[#4285F4]/25
              to-transparent
            "
          />

          {/* Cyan ambient */}
          <div
            className="
              absolute
              left-[20%]
              bottom-[10%]
              h-72
              w-72
              rounded-full
              bg-[#00C9FF]/6
              blur-[110px]
            "
          />
        </>
      )}

      {/* =====================================================
          PROJECTS — FLOATING ORBS
      ===================================================== */}
      {variant === "orbs" && (
        <>
          {/* Blue */}
          <div
            className="
              absolute
              -left-32
              top-10
              h-[480px]
              w-[480px]
              animate-[float_10s_ease-in-out_infinite]
              rounded-full
              bg-[#4285F4]/12
              blur-[120px]
            "
          />

          {/* Purple */}
          <div
            className="
              absolute
              -right-32
              top-1/3
              h-[500px]
              w-[500px]
              animate-[float_14s_ease-in-out_infinite]
              rounded-full
              bg-[#6C63FF]/10
              blur-[130px]
            "
          />

          {/* Cyan */}
          <div
            className="
              absolute
              bottom-[-180px]
              left-1/3
              h-[450px]
              w-[450px]
              rounded-full
              bg-[#00C9FF]/9
              blur-[120px]
            "
          />
        </>
      )}

      {/* =====================================================
          CERTIFICATIONS — CONSTELLATION
      ===================================================== */}
      {variant === "constellation" && (
        <>
          <div className="absolute inset-0">
            {[
              ["12%", "18%", "#4285F4"],
              ["22%", "42%", "#00C9FF"],
              ["35%", "15%", "#6C63FF"],
              ["47%", "30%", "#4285F4"],
              ["63%", "17%", "#00C9FF"],
              ["74%", "43%", "#4285F4"],
              ["87%", "22%", "#6C63FF"],
              ["16%", "74%", "#00C9FF"],
              ["39%", "82%", "#4285F4"],
              ["68%", "76%", "#00C9FF"],
              ["88%", "72%", "#4285F4"],
              ["53%", "60%", "#6C63FF"],
            ].map(([left, top, color], index) => (
              <span
                key={index}
                className="absolute h-1.5 w-1.5 rounded-full"
                style={{
                  left,
                  top,
                  backgroundColor: color,
                  boxShadow: `0 0 14px ${color}`,
                  opacity: 0.7,
                }}
              />
            ))}
          </div>

          <div
            className="
              absolute
              left-1/2
              top-1/2
              h-[500px]
              w-[500px]
              -translate-x-1/2
              -translate-y-1/2
              rounded-full
              bg-[#4285F4]/6
              blur-[130px]
            "
          />
        </>
      )}

      {/* =====================================================
          BLOG — DOT MATRIX
      ===================================================== */}
      {variant === "dots" && (
        <>
          <div
            className="absolute inset-0 opacity-80"
            style={{
              backgroundImage:
                "radial-gradient(rgba(66,133,244,0.18) 1px, transparent 1px)",
              backgroundSize: "26px 26px",
            }}
          />

          <div
            className="
              absolute
              left-1/2
              top-1/3
              h-[500px]
              w-[700px]
              -translate-x-1/2
              rounded-full
              bg-[#00C9FF]/7
              blur-[130px]
            "
          />
        </>
      )}

      {/* =====================================================
          GITHUB
      ===================================================== */}
      {variant === "github" && (
        <>
          <div
            className="
              absolute
              left-1/2
              top-1/2
              h-[600px]
              w-[600px]
              -translate-x-1/2
              -translate-y-1/2
              rounded-full
              bg-[#34A853]/8
              blur-[150px]
            "
          />

          <div
            className="
              absolute
              left-0
              top-0
              h-80
              w-80
              rounded-full
              bg-[#4285F4]/5
              blur-[120px]
            "
          />
        </>
      )}

      {/* =====================================================
          CONTACT
      ===================================================== */}
      {variant === "contact" && (
        <>
          <div
            className="
              absolute
              left-1/2
              top-1/3
              h-[600px]
              w-[800px]
              -translate-x-1/2
              rounded-full
              bg-[#00C9FF]/12
              blur-[150px]
            "
          />

          <div
            className="
              absolute
              -left-40
              bottom-[-150px]
              h-[500px]
              w-[500px]
              rounded-full
              bg-[#4285F4]/13
              blur-[130px]
            "
          />

          <div
            className="
              absolute
              -right-40
              bottom-[-150px]
              h-[500px]
              w-[500px]
              rounded-full
              bg-[#6C63FF]/13
              blur-[130px]
            "
          />

          <div
            className="
              absolute
              inset-x-0
              top-0
              h-px
              bg-gradient-to-r
              from-transparent
              via-[#00C9FF]/50
              to-transparent
            "
          />
        </>
      )}
    </div>
  )
}