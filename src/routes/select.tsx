import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ROUTE_LIST, type RouteId } from "@/lib/routes-data";
import indiaRoutePath from "@/assets/glowing route map.mp4";
import { stopBackgroundMusic } from "@/lib/backgroundMusic";

export const Route = createFileRoute("/select")({
  head: () => ({
    meta: [
      { title: "Choose Your Route — Yatra" },
      {
        name: "description",
        content:
          "Pick one of four illustrated routes across ancient India and begin your journey.",
      },
      { property: "og:title", content: "Choose Your Route — Yatra" },
      {
        property: "og:description",
        content: "Four glowing trade routes across ancient India.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/select" },
    ],
    links: [{ rel: "canonical", href: "/select" }],
  }),
  component: SelectRoute,
});

function SelectRoute() {
  const navigate = useNavigate();
  const [active, setActive] = useState<RouteId | null>(null);

  const current =
    ROUTE_LIST.find((r) => r.id === active) ?? null;

  const start = () => {
    if (!active) return;

    stopBackgroundMusic();

    navigate({
      to: "/journey/$routeId",
      params: { routeId: active },
    });
  };

  // Original desktop map coordinates
  const desktopPositions: Record<
    string,
    { left: string; top: string }
  > = {
    uttarapath: { left: "45%", top: "10%" },
    dakshinapath: { left: "58%", top: "40%" },
    pubbantapath: { left: "81%", top: "56%" },
    aparantapath: { left: "48%", top: "43%" },
  };

  // Adjusted mobile positions
  const mobilePositions: Record<
    string,
    { left: string; top: string }
  > = {
    uttarapath: { left: "43%", top: "16%" },
    dakshinapath: { left: "58%", top: "43%" },
    pubbantapath: { left: "82%", top: "58%" },
    aparantapath: { left: "40%", top: "49%" },
  };

  return (
    <main className="fixed inset-0 w-full h-[100dvh] overflow-hidden bg-black">

      {/* RESPONSIVE MAP VIDEO */}

      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-fill sm:object-fill"
      >
        <source src={indiaRoutePath} type="video/mp4" />
      </video>

      {/* HEADING */}

      <div className="absolute top-3 sm:top-5 md:top-7 left-0 right-0 z-20 px-3 sm:px-5 text-center">

        <h1 className="text-lg sm:text-2xl md:text-3xl font-black tracking-tight text-white drop-shadow-[0_3px_8px_rgba(0,0,0,0.8)] leading-tight">
          Choose your route across ancient India
        </h1>

        <p className="mt-1 text-[11px] sm:text-sm text-white/95 drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)]">
          Tap a glowing stop on the map to open its story.
        </p>

      </div>

      {/* ROUTE MARKERS */}

      {ROUTE_LIST.map((r) => {
        const isActive = active === r.id;

        const desktop = desktopPositions[r.id];
        const mobile = mobilePositions[r.id];

        return (
          <button
            key={r.id}
            onClick={() => setActive(r.id)}
            aria-label={`Open ${r.name}`}
            className="route-marker absolute z-20 -translate-x-1/2 -translate-y-1/2 group focus:outline-none focus-visible:ring-4 focus-visible:ring-white rounded-full"
            style={{
              left: desktop?.left,
              top: desktop?.top,
              ["--mobile-left" as string]: mobile?.left,
              ["--mobile-top" as string]: mobile?.top,
            } as React.CSSProperties}
          >

            {/* PULSING HALO */}

            <span
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-8 w-8 sm:h-10 sm:w-10 rounded-full animate-ping"
              style={{
                backgroundColor: `${r.glow}66`,
              }}
            />

            {/* GLOWING CORE */}

            <span
              className={`relative block rounded-full border-2 border-white transition-transform ${
                isActive
                  ? "h-6 w-6 scale-110"
                  : "h-4 w-4 sm:h-5 sm:w-5 group-hover:scale-110"
              }`}
              style={{
                backgroundColor: r.glow,
                boxShadow: `0 0 0 4px ${r.glow}33, 0 0 22px 6px ${r.glow}bb`,
              }}
            />

            {/* ROUTE LABEL */}

            <span
              className="pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-full px-2 sm:px-2.5 py-1 text-[9px] sm:text-[11px] font-semibold shadow-md"
              style={{
                backgroundColor: "#fbf3df",
                color: "#3a1e08",
                border: `1.5px solid ${r.glow}`,
              }}
            >
              {r.name}
            </span>

          </button>
        );
      })}

      {/* ROUTE POSITION RESPONSIVENESS */}

<style>
  {`
    @media (max-width: 600px) {
      .route-marker {
        left: var(--mobile-left) !important;
        top: var(--mobile-top) !important;
      }
    }
  `}
</style>

      {/* POPUP OVERLAY */}

      {current && (

        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 py-5 animate-fade-in"
          onClick={() => setActive(null)}
        >

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="route-title"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md max-h-[85dvh] overflow-hidden rounded-2xl sm:rounded-3xl bg-[#fbf3df] p-3 sm:p-6 shadow-2xl animate-scale-in"
            style={{
              border: `2px solid ${current.glow}`,
              boxShadow: `0 20px 60px ${current.glow}66`,
            }}
          >

            {/* POPUP HEADER */}

            <div className="flex items-start justify-between gap-3">

              <div>

                <div
                  className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.15em]"
                  style={{ color: current.glow }}
                >
                  {current.tagline}
                </div>

                <h2
                  id="route-title"
                  className="mt-1 text-xl sm:text-2xl font-black text-[#3a1e08]"
                >
                  {current.name}
                </h2>

              </div>

              <button
                onClick={() => setActive(null)}
                aria-label="Close"
                className="rounded-full px-2 py-1 text-xl text-[#3a1e08]/60 hover:text-[#3a1e08]"
              >
                ✕
              </button>

            </div>

            {/* BEGIN JOURNEY BUTTON */}

            <button
              onClick={start}
              className="mt-5 w-full rounded-full py-3 px-3 text-sm sm:text-base font-bold text-white transition-transform hover:scale-[1.02] active:scale-95"
              style={{
                backgroundColor: current.glow,
                boxShadow: `0 8px 24px ${current.glow}88`,
              }}
            >
              Begin the {current.name} →
            </button>

          </div>

        </div>

      )}

    </main>
  );
}