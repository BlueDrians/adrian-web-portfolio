import { CERTIFICATIONS } from "@/lib/data"
import { formatMonth } from "@/lib/utils"

export default function CertificationsSection() {
  const today = new Date().toISOString().slice(0, 10)
  const newestExpiryFirst = [...CERTIFICATIONS].sort((a, b) =>
    (b.expiryDate ?? "").localeCompare(a.expiryDate ?? "")
  )

  return (
    <section id="certifications" className="bg-dawn pb-16 pt-24 text-ink lg:py-26">
      <div className="mx-auto grid max-w-[1200px] gap-x-16 gap-y-8 px-[clamp(1.25rem,5vw,4rem)] lg:grid-cols-[4fr_8fr] xl:px-0">
        <div>
          <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.01em]">
            Certifications
          </h2>
          <p className="mt-4 max-w-[22rem] text-[1.0625rem] leading-relaxed">
            All issued by Google Cloud. Each one links to its public record on
            Credly.
          </p>
        </div>

        <ul className="border-t border-line/40!">
          {newestExpiryFirst.map((cert) => (
            <li key={cert.id} className="border-b border-line/40!">
              <a
                href={cert.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col gap-x-6 py-3 sm:flex-row sm:items-baseline sm:justify-between"
              >
                <span className="font-display text-lg leading-snug underline decoration-line decoration-1 underline-offset-[6px] transition-[text-decoration-color,text-decoration-thickness] duration-150 group-hover:decoration-route group-hover:decoration-[3px]">
                  {cert.name}
                </span>
                {cert.expiryDate && (
                  <span className="mt-1.5 shrink-0 text-base text-ink-2 sm:mt-0">
                    {cert.expiryDate < today ? "Expired" : "Valid to"}{" "}
                    {formatMonth(cert.expiryDate)}
                  </span>
                )}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
