import { Countdown } from "@/components/countdown";
import { Icon, Spark } from "@/components/icons";
import { Reveal } from "@/components/motion";
import { Accent, ButtonLink, Container, SectionTitle } from "@/components/ui";
import { site, ticketChecklist } from "@/lib/content";

export function Pricing() {
  const savings = Number(site.regularPrice.slice(1)) - Number(site.price.slice(1));

  return (
    <section id="ticket" className="bg-paper px-4 py-20 text-ink sm:px-8 md:py-35">
      <Container className="grid items-center gap-16 lg:grid-cols-[1.1fr_1fr]">
        <div className="flex flex-col gap-8">
          <SectionTitle>
            Asegura tu <Accent>lugar.</Accent>
          </SectionTitle>
          <Reveal as="p" delay={120} className="max-w-[500px] text-lg leading-relaxed text-body">
            Las clases inician el lunes {site.startLabel} a las {site.time}.
          </Reveal>

          <Reveal delay={200}>
            <Countdown target={site.startISO} />
          </Reveal>
        </div>

        {/*
          Tarjeta de precio. En tablet (md) se reparte en dos columnas: precio y botón a la
          izquierda, lista a la derecha. En móvil y en escritorio va en una sola columna.
        */}
        <Reveal
          delay={150}
          className="flex flex-col gap-7 rounded-[32px] bg-ink p-8 text-paper shadow-[0_30px_80px_rgb(11_12_10/0.25)] sm:p-10 md:grid md:grid-cols-2 md:items-center md:gap-x-12 lg:flex lg:flex-col lg:items-stretch"
        >
          <div className="flex min-w-0 flex-col gap-6 md:col-start-1 md:row-start-1">
            <dl className="flex flex-col gap-2 text-sm">
              <div className="flex items-baseline justify-between gap-4 text-muted">
                <dt>Ticket real</dt>
                <dd className="text-xl font-semibold line-through">{site.regularPrice}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt>Ticket con descuento</dt>
                <dd className="text-xl font-semibold">{site.discountPrice}</dd>
              </div>
            </dl>
            <div className="relative -rotate-1 rounded-2xl bg-accent text-ink shadow-[0_12px_40px_rgb(205_242_75/0.12)]">
              <div className="flex flex-col gap-6 p-5 sm:p-6 md:p-5 lg:p-6">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 flex-col gap-2">
                    <p className="label-mono flex items-center gap-1.5 text-[10px] leading-relaxed">
                      <Spark className="size-3.5 flex-none" />
                      Descuento especial
                    </p>
                    <h3 className="max-w-[190px] text-[22px] leading-[1.05] font-bold tracking-[-0.04em] sm:text-[26px]">
                      Tu ventaja por llegar primero.
                    </h3>
                  </div>
                  <div className="flex size-18 flex-none rotate-9 flex-col items-center justify-center rounded-full border border-ink/40 text-center ring-1 ring-ink/20 ring-offset-3 ring-offset-accent">
                    <span className="label-mono text-[8px]">Primeras</span>
                    <span className="font-display text-[28px] leading-none">{site.earlyBirdLimit}</span>
                    <span className="label-mono text-[8px]">personas</span>
                  </div>
                </div>
                <span className="font-display text-[clamp(80px,8vw,120px)] leading-[0.82] tracking-[-0.06em] [font-stretch:112%] md:text-[88px] lg:text-[clamp(88px,8vw,120px)]">
                  {site.price}
                </span>
                <p className="text-sm font-medium">Acceso completo al programa</p>
              </div>
              <div className="relative flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-dashed border-ink/35 px-5 py-4 sm:px-6 md:px-5 lg:px-6">
                <span aria-hidden="true" className="absolute -top-2.5 -left-2.5 size-5 rounded-full bg-ink" />
                <span aria-hidden="true" className="absolute -top-2.5 -right-2.5 size-5 rounded-full bg-ink" />
                <span className="rounded-full bg-ink px-3 py-1 text-sm font-bold text-accent">
                  Ahorras ${savings}
                </span>
                <span className="text-xs text-on-accent">frente al ticket real</span>
              </div>
            </div>
          </div>

          <ul className="flex flex-col gap-3.5 border-t border-line pt-6 md:col-start-2 md:row-span-2 md:row-start-1 md:border-t-0 md:border-l md:pt-0 md:pl-12 lg:border-t lg:border-l-0 lg:pt-6 lg:pl-0">
            {ticketChecklist.map((item) => (
              <li key={item} className="flex items-center gap-3 text-base">
                <Icon name="check" strokeWidth={2} className="size-5 flex-none text-accent" />
                {item}
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-5 md:col-start-1 md:row-start-2">
            <ButtonLink href={site.links.checkout} size="lg" arrow className="w-full">
              Reservar mi cupo
            </ButtonLink>
            <a
              href={site.links.whatsapp}
              className="self-center text-[15px] text-muted-2 underline underline-offset-4 transition-colors hover:text-paper"
            >
              ¿Tienes dudas? Escríbenos por WhatsApp
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
