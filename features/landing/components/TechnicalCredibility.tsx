import { ENGINEERING_ITEMS } from "@/features/landing/data"
import { Reveal } from "./Reveal"

export function TechnicalCredibility() {
  return (
    <section
      aria-labelledby="engineering-heading"
      className="border-y border-if-border bg-if-rail py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div>
              <h2
                id="engineering-heading"
                className="text-[30px] font-medium tracking-[-0.025em] leading-[1.14] text-if-ink sm:text-[36px]"
              >
                Built with engineering discipline.
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-if-muted sm:text-base">
                Designed around reliable APIs, structured data, controlled access and
                observable backend systems.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">
              {ENGINEERING_ITEMS.map((item) => (
                <div key={item.label} className="space-y-2 border-t border-if-border pt-4">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-if-accent"
                      aria-hidden="true"
                    />
                    <h3 className="text-sm font-medium text-if-ink">{item.label}</h3>
                  </div>
                  <p className="text-xs leading-relaxed text-if-muted">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
