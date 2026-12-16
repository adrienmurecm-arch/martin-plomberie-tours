import { MapPin } from "lucide-react";

import { business, communes } from "@/lib/site";

// Position approximative des communes autour de Tours, en km (est, nord).
const points = [
  { name: "Saint-Cyr-sur-Loire", x: -2.5, y: 3, anchor: "end" as const },
  { name: "Fondettes", x: -7, y: 4, anchor: "end" as const },
  { name: "La Riche", x: -4, y: -0.3, anchor: "end" as const },
  { name: "Ballan-Miré", x: -8.5, y: -5.5, anchor: "start" as const },
  { name: "Joué-lès-Tours", x: -3, y: -5, anchor: "start" as const },
  { name: "Chambray-lès-Tours", x: 2, y: -8, anchor: "middle" as const },
  { name: "Saint-Avertin", x: 3.5, y: -4, anchor: "start" as const },
  { name: "Saint-Pierre-des-Corps", x: 3.5, y: 0.6, anchor: "start" as const },
  { name: "Montlouis-sur-Loire", x: 10, y: -1.5, anchor: "middle" as const },
  { name: "Vouvray", x: 9, y: 3.5, anchor: "middle" as const },
];

const SCALE = 10; // 1 km = 10 unités
const px = (km: number) => 200 + km * SCALE;
const py = (km: number) => 200 - km * SCALE;

export function Zone() {
  return (
    <section id="zone" className="bg-card py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="text-sm font-semibold tracking-widest text-accent-deep uppercase">
            Zone d'intervention
          </p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            {business.city} et {business.radiusKm} km autour
          </h2>
          <p className="mt-4 text-muted-foreground">
            Nous nous déplaçons dans tout Tours et dans les communes situées à moins de{" "}
            {business.radiusKm} km, au même tarif de déplacement.
          </p>

          <ul className="mt-7 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
            {communes.map((commune) => (
              <li key={commune} className="flex items-center gap-2 text-[0.98rem] font-medium">
                <MapPin className="size-4 shrink-0 text-accent" aria-hidden="true" />
                {commune}
              </li>
            ))}
          </ul>

          <p className="mt-7 rounded-xl bg-secondary px-5 py-4 text-[0.98rem]">
            Vous êtes un peu plus loin ?{" "}
            <a
              href={business.phoneHref}
              className="font-semibold text-accent-deep underline underline-offset-4"
            >
              Appelez-nous au {business.phoneDisplay}
            </a>
            , nous regarderons ensemble.
          </p>
        </div>

        <div className="rounded-3xl bg-background p-4 sm:p-6">
          <svg
            viewBox="0 0 400 400"
            role="img"
            aria-label={`Schéma de la zone d'intervention : un cercle de ${business.radiusKm} km centré sur Tours`}
            className="h-auto w-full"
          >
            <circle
              cx="200"
              cy="200"
              r={business.radiusKm * SCALE}
              className="fill-accent/10 stroke-accent"
              strokeWidth="2"
              strokeDasharray="6 6"
            />
            <circle cx="200" cy="200" r="75" className="fill-accent/10" />
            {/* La Loire */}
            <path
              d="M10 172 C 90 160, 140 196, 200 186 S 320 150, 392 168"
              fill="none"
              className="stroke-primary/25"
              strokeWidth="9"
              strokeLinecap="round"
            />
            <text x="24" y="156" className="fill-primary/50 text-[11px] italic">
              La Loire
            </text>

            {points.map((point) => (
              <g key={point.name}>
                <circle cx={px(point.x)} cy={py(point.y)} r="3.5" className="fill-primary" />
                <text
                  x={px(point.x) + (point.anchor === "start" ? 7 : point.anchor === "end" ? -7 : 0)}
                  y={py(point.y) + (point.anchor === "middle" ? 16 : 4)}
                  textAnchor={point.anchor}
                  className="fill-primary text-[10.5px] font-medium"
                >
                  {point.name}
                </text>
              </g>
            ))}

            <circle cx="200" cy="200" r="9" className="fill-accent" />
            <circle cx="200" cy="200" r="3.5" className="fill-accent-foreground" />
            <text
              x="200"
              y="225"
              textAnchor="middle"
              className="fill-primary font-display text-[17px] font-extrabold"
            >
              Tours
            </text>

            <line
              x1="200"
              y1="200"
              x2={200 + business.radiusKm * SCALE * 0.7071}
              y2={200 - business.radiusKm * SCALE * 0.7071}
              className="stroke-accent-deep"
              strokeWidth="1.5"
            />
            <text x="262" y="118" className="fill-accent-deep text-[13px] font-bold">
              {business.radiusKm} km
            </text>
          </svg>
        </div>
      </div>
    </section>
  );
}
