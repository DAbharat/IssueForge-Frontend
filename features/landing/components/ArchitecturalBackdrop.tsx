import { cn } from "@/lib/utils"

type ArchitecturalBackdropProps = {
  variant: "hero" | "aperture" | "horizon"
  className?: string
}

export function ArchitecturalBackdrop({
  variant,
  className,
}: ArchitecturalBackdropProps) {
  if (variant === "hero") {
    return (
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 overflow-hidden select-none",
          className
        )}
      >
        {/* Right atmospheric focal wash behind the 3D workspace planes */}
        <div
          className="absolute -top-24 right-[-8%] h-[620px] w-[720px] opacity-90"
          style={{
            background:
              "radial-gradient(ellipse 58% 52% at 62% 46%, rgba(41, 157, 230, 0.11) 0%, rgba(19, 30, 41, 0.28) 42%, rgba(16, 16, 16, 0) 75%)",
          }}
        />

        {/* Bespoke engraved architectural cycle rings and structural axes matching /login & /register */}
        <svg
          viewBox="0 0 1440 760"
          fill="none"
          className="absolute inset-0 h-full w-full object-cover opacity-85"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="if-hero-fade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#EDEDED" stopOpacity="0.14" />
              <stop offset="65%" stopColor="#EDEDED" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#101010" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="if-sky-arc" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#299DE6" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#299DE6" stopOpacity="0.04" />
            </linearGradient>
          </defs>

          {/* Subtle engraved coordinate axes anchored off the composition */}
          <line x1="940" y1="0" x2="940" y2="760" stroke="#222222" strokeWidth="1" />
          <line x1="0" y1="360" x2="1440" y2="360" stroke="#1E1E1E" strokeWidth="1" />
          <line x1="360" y1="0" x2="940" y2="580" stroke="#1C1C1C" strokeWidth="1" />

          {/* Concentric cycle system echoing AuthCardLayout geometry */}
          <circle
            cx="940"
            cy="360"
            r="340"
            pathLength={480}
            stroke="url(#if-hero-fade)"
            strokeWidth="1"
            className="if-stroke-draw"
          />
          <circle
            cx="940"
            cy="360"
            r="250"
            stroke="#262626"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <circle
            cx="940"
            cy="360"
            r="165"
            pathLength={480}
            stroke="url(#if-sky-arc)"
            strokeWidth="1.2"
            className="if-stroke-draw"
          />

          {/* Offset architectural framing arcs behind headline */}
          <circle cx="110" cy="140" r="190" stroke="#1B1B1B" strokeWidth="1" />
          <circle cx="110" cy="140" r="110" stroke="#222222" strokeWidth="1" />

          {/* Precision node markers along orbital intersections */}
          <circle cx="940" cy="195" r="4" fill="#101010" stroke="#299DE6" strokeWidth="1.5" />
          <circle cx="690" cy="360" r="3.5" fill="#101010" stroke="#666666" strokeWidth="1.5" />
          <circle cx="1190" cy="360" r="3.5" fill="#101010" stroke="#299DE6" strokeWidth="1.2" />
          <circle cx="940" cy="610" r="3" fill="#262626" />
        </svg>
      </div>
    )
  }

  if (variant === "aperture") {
    return (
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 overflow-hidden select-none",
          className
        )}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 50% 60% at 50% 50%, rgba(19, 30, 41, 0.52) 0%, rgba(16, 16, 16, 0) 72%)",
          }}
        />
        <svg
          viewBox="0 0 1200 420"
          fill="none"
          className="absolute inset-0 h-full w-full object-cover opacity-70"
          preserveAspectRatio="xMidYMid slice"
        >
          <circle cx="600" cy="210" r="290" stroke="#222222" strokeWidth="1" />
          <circle
            cx="600"
            cy="210"
            r="205"
            stroke="#299DE6"
            strokeOpacity="0.22"
            strokeWidth="1"
            strokeDasharray="3 7"
          />
          <line x1="600" y1="0" x2="600" y2="420" stroke="#1B1B1B" strokeWidth="1" />
          <circle cx="600" cy="5" r="3" fill="#299DE6" fillOpacity="0.5" />
          <circle cx="600" cy="415" r="3" fill="#262626" />
        </svg>
      </div>
    )
  }

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-x-0 bottom-0 h-44 overflow-hidden select-none",
        className
      )}
    >
      <svg
        viewBox="0 0 1440 200"
        fill="none"
        className="h-full w-full object-cover object-bottom"
        preserveAspectRatio="xMidYMax slice"
      >
        <defs>
          <linearGradient id="if-horizon-stroke" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#EDEDED" stopOpacity="0.11" />
            <stop offset="100%" stopColor="#262626" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {/* Isometric architectural wireframe skyline grounded in workspace modules */}
        <path
          d="M0 198 H1440 M40 198 V138 H135 V198 M135 156 H225 V198 M255 198 V102 H345 V198 M345 128 H430 V198 M470 198 V88 H565 V198 M565 142 H660 V198 M780 198 V142 H875 V198 M875 88 H970 V198 M1010 198 V128 H1095 V198 M1095 102 H1185 V198 M1215 198 V156 H1305 V198 M1305 138 H1400 V198"
          stroke="url(#if-horizon-stroke)"
          strokeWidth="1"
        />

        {/* Subtle geometric cross-spans and structural telemetry pins */}
        <path
          d="M255 102 L345 148 M470 88 L565 142 M875 88 L970 142 M1095 102 L1185 148"
          stroke="#222222"
          strokeWidth="1"
        />
        <circle cx="345" cy="102" r="2.5" fill="#299DE6" fillOpacity="0.55" />
        <circle cx="565" cy="88" r="2.5" fill="#299DE6" fillOpacity="0.55" />
        <circle cx="875" cy="88" r="2.5" fill="#299DE6" fillOpacity="0.55" />
        <circle cx="1095" cy="102" r="2.5" fill="#299DE6" fillOpacity="0.55" />

        {/* Central radial ring anchored beneath wordmark */}
        <circle cx="720" cy="200" r="145" stroke="#242424" strokeWidth="1" />
        <circle cx="720" cy="200" r="95" stroke="#299DE6" strokeOpacity="0.18" strokeWidth="1" />
      </svg>
    </div>
  )
}
