"use client"

import { useEffect, useRef, useState } from "react"
import * as Dialog from "@radix-ui/react-dialog"
import { X } from "lucide-react"
import { answerQuestion, type Answer } from "@/lib/answers"

const SUGGESTIONS = [
  "What do you do now?",
  "Which projects have you built?",
  "Which certifications are valid?",
  "Where have you used Terraform?",
]

export default function AskPanel() {
  const [entries, setEntries] = useState<{ question: string; answer: Answer }[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [isHeroVisible, setIsHeroVisible] = useState(true)
  const logRef = useRef<HTMLDivElement>(null)
  const latestRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Show a long answer from its first line
    if (logRef.current && latestRef.current) {
      logRef.current.scrollTop = latestRef.current.offsetTop - 16
    }
  }, [entries])

  useEffect(() => {
    const hero = document.querySelector(".hero")
    if (!hero) return
    const observer = new IntersectionObserver(([entry]) => setIsHeroVisible(entry.isIntersecting))
    observer.observe(hero)
    return () => observer.disconnect()
  }, [])

  const ask = (question: string) =>
    setEntries((previous) => [...previous, { question, answer: answerQuestion(question) }])

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const question = String(new FormData(form).get("question") ?? "").trim()
    if (!question) return
    ask(question)
    form.reset()
  }

  return (
    <Dialog.Root open={isOpen} onOpenChange={setIsOpen} modal={false}>
      <Dialog.Trigger
        // On phones it would cover the career route in the hero
        className={`${isHeroVisible ? "max-sm:invisible" : ""} fixed bottom-4 right-4 z-40 inline-flex h-12 cursor-pointer items-center rounded-[4px] border-2 border-paper! bg-ink px-5 font-display text-base font-bold text-paper transition-colors duration-150 hover:bg-route hover:text-on-route data-[state=open]:invisible sm:bottom-6 sm:right-6 print:hidden`}
      >
        Ask about my work
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Content
          onInteractOutside={(event) => event.preventDefault()}
          className="fixed bottom-4 right-4 z-50 flex h-[34rem] max-h-[calc(100dvh-6rem)] w-[calc(100%-2rem)] max-w-[26rem] flex-col overflow-hidden rounded-[10px] bg-paper text-ink shadow-[0_24px_64px_rgb(11_22_38/0.35)] sm:bottom-6 sm:right-6"
        >
          <div className="flex items-start justify-between gap-4 bg-mist py-3 pl-5 pr-3">
            <div className="pt-2">
              <Dialog.Title className="font-display text-lg font-bold leading-snug">
                Ask about my work
              </Dialog.Title>
              <Dialog.Description className="mt-1 text-base leading-snug text-ink-2">
                Answers are looked up on this site, not written by AI.
              </Dialog.Description>
            </div>
            <Dialog.Close
              aria-label="Close"
              className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-[4px] transition-colors duration-150 hover:bg-paper"
            >
              <X aria-hidden="true" className="size-6" />
            </Dialog.Close>
          </div>

          <div
            ref={logRef}
            role="log"
            aria-label="Questions and answers"
            tabIndex={0}
            className="relative flex-1 overflow-y-auto px-5 py-4 -outline-offset-4!"
          >
            {entries.length === 0 && (
              <ul>
                {SUGGESTIONS.map((question) => (
                  <li key={question}>
                    <button
                      type="button"
                      onClick={() => {
                        ask(question)
                        logRef.current?.focus()
                      }}
                      className="min-h-11 cursor-pointer text-left text-[1.0625rem] text-route underline decoration-1 underline-offset-[6px] hover:decoration-[3px]"
                    >
                      {question}
                    </button>
                  </li>
                ))}
              </ul>
            )}
            {entries.map(({ question, answer }, index) => (
              <div
                key={index}
                ref={index === entries.length - 1 ? latestRef : undefined}
                className="mb-8 last:mb-0"
              >
                <p className="font-display text-base font-bold [overflow-wrap:anywhere]">{question}</p>
                <p className="mt-2 text-[1.0625rem] leading-relaxed [overflow-wrap:anywhere]">
                  {answer.text}
                </p>
                {answer.items && (
                  <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[1.0625rem] leading-normal marker:text-line">
                    {answer.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
                {answer.link && (
                  <a
                    href={answer.link.href}
                    onClick={() => setIsOpen(false)}
                    className="mt-1 inline-flex min-h-11 items-center font-display text-base text-route underline decoration-1 underline-offset-[6px] hover:decoration-[3px]"
                  >
                    {answer.link.label}
                  </a>
                )}
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="bg-mist px-5 pb-5 pt-3">
            <label htmlFor="ask-question" className="mb-2 block font-display text-base">
              Your question
            </label>
            <div className="flex gap-2">
              <input
                id="ask-question"
                name="question"
                autoComplete="off"
                maxLength={200}
                required
                className="h-12 min-w-0 flex-1 rounded-[4px] border border-line! bg-paper px-4 text-[1.0625rem]"
              />
              <button
                type="submit"
                className="h-12 cursor-pointer rounded-[4px] bg-route px-5 font-display text-base font-bold text-on-route transition-colors duration-150 hover:bg-ink hover:text-paper"
              >
                Ask
              </button>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
