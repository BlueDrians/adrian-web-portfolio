"use client"

import * as React from "react"
import Image from "next/image"
import { motion } from "motion/react"
import { SectionHeader } from "@/components/atoms/section-header"
import { MapPin } from "lucide-react"
import {
  PERSONAL_INFO,
  CAREER_TIMELINE,
} from "@/lib/data"
import { SectionBackground } from "@/components/backgrounds/section-background"

export default function AboutSection() {
  return (
    <section
      id="about"
      className="
        relative
        overflow-hidden
        bg-[var(--color-bg-surface)]
        py-24
        text-[var(--color-text-primary)]
        lg:py-32
      "
    >
      <SectionBackground variant="aurora" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* =========================
            HEADER
        ========================= */}
        <SectionHeader
          badge="ABOUT ME"
          title="Passionate About Cloud"
          subtitle="Building the future on Cloud Environment"
          className="mb-16"
        />

        {/* =========================
            CONTENT
        ========================= */}
        <div className="grid items-start gap-16 lg:grid-cols-2">

          {/* =========================
              LEFT COLUMN
          ========================= */}
          <motion.div
            initial={{
              opacity: 0,
              x: -50,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              margin: "-100px",
            }}
            transition={{
              duration: 0.6,
            }}
            className="
              flex
              flex-col
              items-center
              lg:items-start
            "
          >

            {/* Profile Image */}
            <div className="relative mb-8 group">

              {/* Glow */}
              <div
                className="
                  absolute
                  inset-0
                  rounded-full
                  bg-gradient-to-r
                  from-[#4285F4]
                  to-[#00C9FF]
                  opacity-20
                  blur-3xl
                  transition-opacity
                  duration-500
                  group-hover:opacity-40
                "
              />

              {/* Image Frame */}
              <motion.div
                animate={{
                  y: [-8, 8, -8],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 6,
                  ease: "easeInOut",
                }}
                className="
                  relative
                  h-64
                  w-64
                  overflow-hidden
                  rounded-full
                  border-2
                  border-[#4285F4]/30
                  bg-[var(--color-bg-card)]
                  p-2
                  shadow-2xl
                  shadow-[#4285F4]/10
                  md:h-80
                  md:w-80
                "
              >
                <div
                  className="
                    relative
                    h-full
                    w-full
                    overflow-hidden
                    rounded-full
                  "
                >
                  <Image
                    src="/images/adrian.jpeg"
                    alt={PERSONAL_INFO.name}
                    fill
                    priority
                    className="
                      object-cover
                      object-center
                    "
                    sizes="(max-width: 768px) 256px, 320px"
                  />
                </div>
              </motion.div>
            </div>

            {/* Info Cards */}
            <div className="flex w-full max-w-sm flex-col gap-4">

              {/* Location */}
              <div
                className="
                  glass
                  flex
                  items-center
                  gap-2
                  rounded-xl
                  border-[var(--color-border)]
                  p-4
                  text-[var(--color-text-secondary)]
                "
              >
                <MapPin
                  className="h-5 w-5 shrink-0 text-[#4285F4]"
                />

                <span>
                  Tangerang, Indonesia
                </span>
              </div>

              {/* Availability */}
              <div
                className="
                  glass
                  flex
                  items-center
                  gap-3
                  rounded-xl
                  border-[var(--color-border)]
                  p-4
                  text-[var(--color-text-primary)]
                "
              >
                <span className="relative flex h-3 w-3 shrink-0">
                  <span
                    className="
                      absolute
                      inline-flex
                      h-full
                      w-full
                      animate-ping
                      rounded-full
                      bg-[#34A853]
                      opacity-75
                    "
                  />

                  <span
                    className="
                      relative
                      inline-flex
                      h-3
                      w-3
                      rounded-full
                      bg-[#34A853]
                    "
                  />
                </span>

                <span className="font-medium">
                  Open to opportunities
                </span>
              </div>
            </div>
          </motion.div>

          {/* =========================
              RIGHT COLUMN
          ========================= */}
          <div className="flex flex-col gap-12">

            {/* WHO I AM */}
            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                margin: "-100px",
              }}
              transition={{
                duration: 0.6,
                delay: 0.2,
              }}
            >
              <h3
                className="
                  mb-4
                  text-2xl
                  font-semibold
                  text-[var(--color-text-primary)]
                "
              >
                Who I am
              </h3>

              <p
                className="
                  text-lg
                  leading-relaxed
                  text-[var(--color-text-secondary)]
                "
              >
                {PERSONAL_INFO.bio}
              </p>
            </motion.div>

            {/* CAREER JOURNEY */}
            <div>
              <h3
                className="
                  mb-8
                  text-2xl
                  font-semibold
                  text-[var(--color-text-primary)]
                "
              >
                Career Journey
              </h3>

              <div
                className="
                  relative
                  ml-3
                  space-y-8
                  border-l
                  border-[var(--color-border)]
                  md:ml-4
                "
              >
                {CAREER_TIMELINE.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{
                      opacity: 0,
                      x: 20,
                    }}
                    whileInView={{
                      opacity: 1,
                      x: 0,
                    }}
                    viewport={{
                      once: true,
                      margin: "-50px",
                    }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.1,
                    }}
                    className="relative pl-8 md:pl-10"
                  >

                    {/* Timeline Dot */}
                    <div
                      className={`
                        absolute
                        left-[-5px]
                        top-1
                        h-2.5
                        w-2.5
                        rounded-full
                        ${
                          index === 0
                            ? "bg-[#4285F4] ring-4 ring-[#4285F4]/20"
                            : "bg-[var(--color-text-muted)]/40 border border-[var(--color-border-strong)]"
                        }
                      `}
                    />

                    {/* Timeline Card */}
                    <div
                      className={`
                        rounded-2xl
                        border
                        p-6
                        backdrop-blur-xl
                        transition-colors
                        ${
                          index === 0
                            ? `
                              bg-[var(--color-bg-card)]
                              border-[#4285F4]/30
                              shadow-lg
                              shadow-[#4285F4]/5
                            `
                            : `
                              bg-transparent
                              border-[var(--color-border)]
                              hover:bg-[var(--color-bg-elevated)]
                            `
                        }
                      `}
                    >
                      <div
                        className="
                          mb-2
                          flex
                          flex-col
                          gap-2
                          md:flex-row
                          md:items-center
                          md:justify-between
                        "
                      >
                        <h4
                          className="
                            text-xl
                            font-medium
                            text-[var(--color-text-primary)]
                          "
                        >
                          {item.role}
                        </h4>

                        <span
                          className="
                            inline-block
                            w-fit
                            rounded-full
                            border
                            border-[#4285F4]/20
                            bg-[#4285F4]/10
                            px-3
                            py-1
                            text-xs
                            font-medium
                            text-[#4285F4]
                          "
                        >
                          {item.year}
                        </span>
                      </div>

                      <p
                        className="
                          text-[var(--color-text-secondary)]
                        "
                      >
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}