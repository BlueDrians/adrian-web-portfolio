"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Bot, X, Send } from "lucide-react";
import { ChatMessage } from "@/types";
import {
  PERSONAL_INFO,
  CAREER_TIMELINE,
  PROJECTS,
} from "@/lib/data";

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "1",
      role: "assistant",
      content:
        "Hi! I'm Adrian's AI assistant. Ask me about his experience, career journey, projects, skills, or certifications!",
    },
  ]);

  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // =========================================================
  // AUTO SCROLL
  // =========================================================

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen, isTyping]);

  // =========================================================
  // DATA HELPERS
  // =========================================================

  const getCareerSummary = () => {
    if (!CAREER_TIMELINE || CAREER_TIMELINE.length === 0) {
      return "Adrian's career information is currently unavailable.";
    }

    return CAREER_TIMELINE.map(
      (item) =>
        `${item.year}: ${item.role} — ${item.description}`
    ).join("\n");
  };

  const getProjectSummary = () => {
    if (!PROJECTS || PROJECTS.length === 0) {
      return "Adrian's project information is currently unavailable.";
    }

    return PROJECTS.map(
      (project) =>
        `${project.title} (${project.category}) — ${project.description}`
    ).join("\n");
  };

  // =========================================================
  // RESPONSE ENGINE
  // =========================================================

  const generateResponse = (query: string): string => {
    const lowerQuery = query.toLowerCase().trim();

    // ---------------------------------------------------------
    // GREETING
    // ---------------------------------------------------------

    if (
      lowerQuery === "hi" ||
      lowerQuery === "hello" ||
      lowerQuery === "hey" ||
      lowerQuery.includes("good morning") ||
      lowerQuery.includes("good afternoon") ||
      lowerQuery.includes("good evening")
    ) {
      return `Hi! I'm Adrian's AI assistant. You can ask me about his career, experience, projects, skills, certifications, or how to contact him.`;
    }

    // ---------------------------------------------------------
    // WHO IS ADRIAN
    // ---------------------------------------------------------

    if (
      lowerQuery.includes("who is adrian") ||
      lowerQuery.includes("about adrian") ||
      lowerQuery.includes("tell me about adrian") ||
      lowerQuery.includes("siapa adrian")
    ) {
      return (
        PERSONAL_INFO.bio ||
        "Adrian's profile information is currently unavailable."
      );
    }

    // ---------------------------------------------------------
    // EXPERIENCE / CAREER
    // ---------------------------------------------------------

    if (
      lowerQuery.includes("experience") ||
      lowerQuery.includes("career") ||
      lowerQuery.includes("work history") ||
      lowerQuery.includes("background") ||
      lowerQuery.includes("job") ||
      lowerQuery.includes("pekerjaan") ||
      lowerQuery.includes("pengalaman") ||
      lowerQuery.includes("karier") ||
      lowerQuery.includes("kerja")
    ) {
      const career = getCareerSummary();

      return `Here is Adrian's career journey:\n\n${career}`;
    }

    // ---------------------------------------------------------
    // CURRENT ROLE
    // ---------------------------------------------------------

    if (
      lowerQuery.includes("current role") ||
      lowerQuery.includes("current job") ||
      lowerQuery.includes("currently") ||
      lowerQuery.includes("sekarang") ||
      lowerQuery.includes("sekarang kerja")
    ) {
      const current = CAREER_TIMELINE?.[0];

      if (!current) {
        return "Adrian's current role information is currently unavailable.";
      }

      return `Adrian's current role is ${current.role} (${current.year}). ${current.description}`;
    }

    // ---------------------------------------------------------
    // CAREER JOURNEY / TIMELINE
    // ---------------------------------------------------------

    if (
      lowerQuery.includes("career journey") ||
      lowerQuery.includes("timeline") ||
      lowerQuery.includes("career path") ||
      lowerQuery.includes("perjalanan karier") ||
      lowerQuery.includes("riwayat karier")
    ) {
      return `Adrian's career journey:\n\n${getCareerSummary()}`;
    }

    // ---------------------------------------------------------
    // PROJECTS
    // ---------------------------------------------------------

    if (
      lowerQuery.includes("project") ||
      lowerQuery.includes("projects") ||
      lowerQuery.includes("portfolio") ||
      lowerQuery.includes("proyek")
    ) {
      const projects = getProjectSummary();

      return `Some of Adrian's projects include:\n\n${projects}`;
    }

    // ---------------------------------------------------------
    // SPECIFIC PROJECT
    // ---------------------------------------------------------

    const matchedProject = PROJECTS?.find((project) => {
      const title = project.title.toLowerCase();

      return (
        lowerQuery.includes(title) ||
        lowerQuery.includes(project.description.toLowerCase())
      );
    });

    if (matchedProject) {
      return `${matchedProject.title}

${matchedProject.longDescription}

Category: ${matchedProject.category}

Technology:
${matchedProject.techStack.join(", ")}`;
    }

    // ---------------------------------------------------------
    // SKILLS
    // ---------------------------------------------------------

    if (
      lowerQuery.includes("skill") ||
      lowerQuery.includes("skills") ||
      lowerQuery.includes("technology") ||
      lowerQuery.includes("technologies") ||
      lowerQuery.includes("tech stack") ||
      lowerQuery.includes("keahlian") ||
      lowerQuery.includes("teknologi")
    ) {
      return (
        "Adrian's portfolio focuses on cloud architecture, cloud engineering, " +
        "AI solutions, infrastructure automation, DevOps, networking, " +
        "and modern cloud technologies."
      );
    }

    // ---------------------------------------------------------
    // CERTIFICATIONS
    // ---------------------------------------------------------

    if (
      lowerQuery.includes("cert") ||
      lowerQuery.includes("certification") ||
      lowerQuery.includes("certifications") ||
      lowerQuery.includes("sertifikasi") ||
      lowerQuery.includes("certificate")
    ) {
      return (
        "Adrian's certifications are showcased in the Certifications section " +
        "of this portfolio. You can scroll to that section to see the current " +
        "certification list and details."
      );
    }

    // ---------------------------------------------------------
    // CONTACT
    // ---------------------------------------------------------

    if (
      lowerQuery.includes("contact") ||
      lowerQuery.includes("email") ||
      lowerQuery.includes("reach") ||
      lowerQuery.includes("hire") ||
      lowerQuery.includes("connect") ||
      lowerQuery.includes("kontak") ||
      lowerQuery.includes("hubungi")
    ) {
      return (
        "You can contact Adrian through the Contact section of this portfolio. " +
        "There you can find the available contact and social links."
      );
    }

    // ---------------------------------------------------------
    // LOCATION
    // ---------------------------------------------------------

    if (
      lowerQuery.includes("location") ||
      lowerQuery.includes("where is adrian") ||
      lowerQuery.includes("located") ||
      lowerQuery.includes("lokasi") ||
      lowerQuery.includes("tinggal")
    ) {
      return "Adrian is based in Tangerang, Indonesia.";
    }

    // ---------------------------------------------------------
    // DEFAULT
    // ---------------------------------------------------------

    return (
      "I'm mainly here to answer questions about Adrian's professional " +
      "background. Try asking about his experience, career journey, " +
      "projects, skills, certifications, or contact information."
    );
  };

  // =========================================================
  // SEND MESSAGE
  // =========================================================

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();

    if (!input.trim() || isTyping) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content: input.trim(),
    };

    setMessages((prev) => [
      ...prev,
      userMessage,
    ]);

    const query = input.trim();

    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const assistantMessage: ChatMessage = {
        id: `${Date.now()}-assistant`,
        role: "assistant",
        content: generateResponse(query),
      };

      setMessages((prev) => [
        ...prev,
        assistantMessage,
      ]);

      setIsTyping(false);
    }, 700);
  };

  // =========================================================
  // UI
  // =========================================================

  return (
    <>
      {/* =====================================================
          FLOATING BUTTON
      ===================================================== */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{
              scale: 0,
              opacity: 0,
            }}
            animate={{
              scale: 1,
              opacity: 1,
            }}
            exit={{
              scale: 0,
              opacity: 0,
            }}
            whileHover={{
              scale: 1.1,
            }}
            whileTap={{
              scale: 0.9,
            }}
            onClick={() => setIsOpen(true)}
            className="
              fixed
              bottom-6
              right-6
              z-50
              flex
              items-center
              justify-center
              rounded-full
              bg-gradient-to-r
              from-[#4285F4]
              via-[#00C9FF]
              to-[#6C63FF]
              p-4
              text-white
              shadow-2xl
              animate-pulse
              hover:animate-none
            "
            aria-label="Open AI Assistant"
          >
            <Bot className="h-6 w-6" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* =====================================================
          CHAT WINDOW
      ===================================================== */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{
              opacity: 0,
              y: 50,
              scale: 0.9,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: 50,
              scale: 0.9,
            }}
            transition={{
              type: "spring",
              bounce: 0.3,
            }}
            className="
              fixed
              bottom-6
              right-6
              z-50
              flex
              h-[500px]
              max-h-[80vh]
              w-80
              flex-col
              overflow-hidden
              rounded-2xl
              border
              border-[var(--color-border)]
              bg-[var(--color-bg-surface)]/95
              shadow-2xl
              backdrop-blur-xl
              sm:w-96
            "
          >

            {/* =================================================
                HEADER
            ================================================= */}
            <div
              className="
                flex
                items-center
                justify-between
                border-b
                border-[var(--color-border)]
                bg-gradient-to-r
                from-[#4285F4]/10
                to-transparent
                p-4
              "
            >
              <div className="flex items-center gap-2">
                <Bot className="h-5 w-5 text-[#4285F4]" />

                <span
                  className="
                    font-semibold
                    text-[var(--color-text-primary)]
                  "
                >
                  Ask me about Adrian
                </span>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="
                  rounded-md
                  p-1
                  text-[var(--color-text-secondary)]
                  transition-colors
                  hover:bg-[var(--color-bg-elevated)]
                "
                aria-label="Close AI Assistant"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* =================================================
                MESSAGES
            ================================================= */}
            <div
              className="
                flex-1
                space-y-4
                overflow-y-auto
                p-4
              "
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${
                    msg.role === "user"
                      ? "justify-end"
                      : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[82%] whitespace-pre-line rounded-2xl p-3 text-sm ${
                      msg.role === "user"
                        ? "rounded-br-sm bg-[#4285F4] text-white"
                        : `
                          rounded-bl-sm
                          bg-[var(--color-bg-elevated)]
                          text-[var(--color-text-primary)]
                        `
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}

              {/* Typing */}
              {isTyping && (
                <div className="flex justify-start">
                  <div
                    className="
                      flex
                      space-x-1.5
                      rounded-2xl
                      rounded-bl-sm
                      bg-[var(--color-bg-elevated)]
                      p-4
                    "
                  >
                    {[0, 1, 2].map((index) => (
                      <motion.div
                        key={index}
                        animate={{
                          y: [0, -5, 0],
                        }}
                        transition={{
                          duration: 0.6,
                          repeat: Infinity,
                          delay: index * 0.2,
                        }}
                        className="
                          h-1.5
                          w-1.5
                          rounded-full
                          bg-[var(--color-text-muted)]
                        "
                      />
                    ))}
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* =================================================
                INPUT
            ================================================= */}
            <div
              className="
                border-t
                border-[var(--color-border)]
                p-4
              "
            >
              <form
                onSubmit={handleSend}
                className="flex gap-2"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) =>
                    setInput(e.target.value)
                  }
                  placeholder="Ask about Adrian..."
                  className="
                    flex-1
                    rounded-full
                    border
                    border-[var(--color-border)]
                    bg-transparent
                    px-4
                    py-2
                    text-sm
                    text-[var(--color-text-primary)]
                    placeholder:text-[var(--color-text-muted)]
                    transition-colors
                    focus:border-[#4285F4]
                    focus:outline-none
                  "
                />

                <button
                  type="submit"
                  disabled={!input.trim() || isTyping}
                  className="
                    rounded-full
                    bg-[#4285F4]
                    p-2
                    text-white
                    transition-opacity
                    disabled:opacity-50
                  "
                  aria-label="Send message"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}