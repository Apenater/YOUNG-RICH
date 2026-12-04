import Image from "next/image";
import { Icon } from "@/components/icons";
import { Reveal } from "@/components/motion";
import { Accent, Container, SectionTitle } from "@/components/ui";
import { mentors, type Mentor } from "@/lib/content";

export function Mentors() {
  return (
    <section id="mentores" className="bg-paper px-4 py-20 text-ink sm:px-8 md:py-35">
      <Container className="flex flex-col gap-14">
        <div className="grid items-end gap-12 lg:grid-cols-[1.4fr_1fr]">
          <SectionTitle>
            Dos jóvenes <Accent>salvadoreños.</Accent> Una visión.
          </SectionTitle>
          <Reveal as="p" delay={150} className="text-lg leading-relaxed text-body">
            Creamos Young &amp; Rich para compartir nuestros conocimientos, experiencias y
            herramientas en el mundo de las finanzas, las inversiones y los negocios.
          </Reveal>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {mentors.map((mentor, i) => (
            <MentorCard key={mentor.name} mentor={mentor} delay={i * 130} />
          ))}
        </div>
      </Container>
    </section>
  );
}

function MentorCard({ mentor, delay }: { mentor: Mentor; delay: number }) {
  return (
    <Reveal
      as="article"
      delay={delay}
      className="flex flex-col overflow-hidden rounded-[28px] border border-paper-line bg-paper-2"
    >
      <div className="relative aspect-square">
        <Image
          src={mentor.photo}
          alt={mentor.name}
          fill
          sizes="(min-width: 1304px) 608px, (min-width: 1024px) calc((100vw - 88px) / 2), (min-width: 640px) calc(100vw - 64px), calc(100vw - 32px)"
          className="object-cover object-[center_60%]"
        />
        <div className="absolute inset-x-5 bottom-5 flex flex-wrap gap-2">
          {mentor.chips.map((chip, i) => (
            <span
              key={chip}
              className={`label-mono rounded-full px-3 py-2 text-[11px] text-ink ${i === 0 ? "bg-accent" : "bg-paper"}`}
            >
              {chip}
            </span>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-3.5 p-8">
        <p className="label-mono text-xs text-subtle">{mentor.role}</p>
        <h3 className="font-display text-[40px] leading-[0.95] tracking-[-0.03em]">{mentor.name}</h3>
        {mentor.bio.map((paragraph) => (
          <p key={paragraph} className="text-[17px] leading-relaxed text-body">
            {paragraph}
          </p>
        ))}
        <ul className="mt-2 flex flex-wrap gap-2.5">
          {mentor.socials.map((social) => (
            <li key={social.href}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-paper-line px-4 text-sm font-semibold text-ink transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-paper"
              >
                <Icon name="music" strokeWidth={1.8} className="size-4" />
                {social.network} · {social.handle}
                <Icon name="arrowUpRight" strokeWidth={2} className="size-3.5" />
                <span className="sr-only">(se abre en una pestaña nueva)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}
