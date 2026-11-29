import { HOW_IT_WORKS_STEPS } from "@/features/landing/data"
import { Reveal } from "./Reveal"

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="border-t border-if-border bg-if-canvas py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <h2
              id="how-it-works-heading"
              className="text-[30px] font-medium tracking-[-0.025em] leading-[1.14] text-if-ink sm:text-[38px]"
            >
              From workspace to shipped work.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-if-muted sm:text-base">
              A straightforward workflow that keeps your engineering team aligned.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-12">
          {HOW_IT_WORKS_STEPS.map((item, index) => (
            <Reveal
              key={item.step}
              delayMs={index * 70}
              className="border-t border-if-border pt-6"
            >
              <span className="font-mono text-xs font-medium text-if-accent">
                {item.step}
              </span>
              <h3 className="mt-4 text-[17px] font-medium tracking-[-0.015em] text-if-ink">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-if-muted">
                {item.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
