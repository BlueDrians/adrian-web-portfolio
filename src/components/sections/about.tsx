import Image from "next/image"
import { Portrait3D } from "@/components/portrait-3d"
import { PERSONAL_INFO } from "@/lib/data"

const PHOTO_ALT = "Adrian seen from behind, looking across a lake towards apartment towers"

export default function AboutSection({ deep = false }: { deep?: boolean }) {
  return (
    <section id="about" className="bg-paper pb-10 pt-24 text-ink lg:pb-16 lg:pt-26">
      <div className="mx-auto grid max-w-[1200px] items-center gap-x-16 gap-y-10 px-[clamp(1.25rem,5vw,4rem)] md:grid-cols-[5fr_7fr] xl:px-0">
        {deep ? (
          <Portrait3D alt={PHOTO_ALT} />
        ) : (
          <Image
            src="/images/adrian.jpeg"
            alt={PHOTO_ALT}
            width={720}
            height={721}
            sizes="(min-width: 1200px) 474px, (min-width: 768px) 40vw, 90vw"
            className="h-auto w-full max-md:order-last"
          />
        )}
        <div>
          <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.01em]">
            About
          </h2>
          <p className="mt-6 max-w-[36rem] text-xl leading-relaxed">
            {PERSONAL_INFO.bio}
          </p>
          <p className="mt-6 text-[1.0625rem] leading-relaxed text-ink-2">
            {PERSONAL_INFO.location}. {PERSONAL_INFO.availability}.
          </p>
        </div>
      </div>
    </section>
  )
}
