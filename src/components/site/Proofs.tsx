import { Award, FileCheck, ShieldCheck, Star } from "lucide-react";

import chauffeEau from "@/assets/realisation-chauffe-eau.jpg.asset.json";
import radiateur from "@/assets/realisation-radiateur.jpg.asset.json";
import robinet from "@/assets/realisation-robinet-cuisine.jpg.asset.json";
import salleDeBain from "@/assets/realisation-salle-de-bain.jpg.asset.json";
import tuyauterie from "@/assets/realisation-tuyauterie-cuivre.jpg.asset.json";
import wc from "@/assets/realisation-wc-suspendu.jpg.asset.json";

const stats = [
  { value: "12 ans", label: "d'expérience" },
  { value: "1 800", label: "interventions réalisées" },
  { value: "4,9/5", label: "note moyenne des clients" },
];

const works = [
  {
    src: salleDeBain.url,
    alt: "Salle de bain rénovée avec douche à l'italienne et meuble vasque en chêne",
    title: "Rénovation de salle de bain",
    place: "Saint-Cyr-sur-Loire",
  },
  {
    src: chauffeEau.url,
    alt: "Chauffe-eau électrique neuf fixé au mur avec ses raccords en cuivre",
    title: "Remplacement de chauffe-eau",
    place: "Joué-lès-Tours",
  },
  {
    src: robinet.url,
    alt: "Mitigeur de cuisine neuf posé sur un évier blanc",
    title: "Pose d'un mitigeur de cuisine",
    place: "Tours centre",
  },
  {
    src: radiateur.url,
    alt: "Radiateur neuf avec robinet thermostatique sous une fenêtre",
    title: "Remplacement de radiateurs",
    place: "Vouvray",
  },
  {
    src: wc.url,
    alt: "WC suspendu blanc installé dans une petite pièce carrelée",
    title: "Installation d'un WC suspendu",
    place: "Saint-Avertin",
  },
  {
    src: tuyauterie.url,
    alt: "Tuyaux en cuivre neufs soudés et fixés proprement le long d'un mur",
    title: "Réfection de tuyauterie en cuivre",
    place: "La Riche",
  },
];

const reviews = [
  {
    name: "Claire",
    place: "Saint-Avertin",
    text: "Fuite sous l'évier un lundi matin, réparée dans la journée. Prix annoncé avant, aucune surprise sur la facture.",
  },
  {
    name: "Julien",
    place: "Tours Nord",
    text: "Salle de bain refaite entièrement. Chantier propre, délais tenus et de bons conseils sur le choix de la douche.",
  },
  {
    name: "Monique",
    place: "Fondettes",
    text: "Chauffe-eau remplacé rapidement. Un artisan ponctuel, aimable, qui explique ce qu'il fait.",
  },
];

const guarantees = [
  { icon: ShieldCheck, label: "Assurance décennale" },
  { icon: Award, label: "Artisan qualifié" },
  { icon: FileCheck, label: "Devis gratuit" },
];

export function Proofs() {
  return (
    <section id="realisations" className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-widest text-accent-deep uppercase">
            Réalisations et avis
          </p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            Des chantiers soignés, des clients qui nous recommandent
          </h2>
        </div>

        <dl className="mt-10 grid gap-4 sm:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-2xl bg-secondary px-6 py-5">
              <dd className="font-display text-4xl font-extrabold text-primary">{stat.value}</dd>
              <dt className="mt-1 text-[0.95rem] text-muted-foreground">{stat.label}</dt>
            </div>
          ))}
        </dl>

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {works.map((work) => (
            <li key={work.title} className="overflow-hidden rounded-2xl bg-card shadow-soft">
              <img
                src={work.src}
                alt={work.alt}
                width={1472}
                height={1104}
                loading="lazy"
                className="aspect-4/3 w-full object-cover"
              />
              <div className="px-5 py-4">
                <h3 className="text-lg font-bold">{work.title}</h3>
                <p className="text-sm text-muted-foreground">{work.place}</p>
              </div>
            </li>
          ))}
        </ul>

        <ul className="mt-12 grid gap-5 lg:grid-cols-3">
          {reviews.map((review) => (
            <li key={review.name} className="rounded-2xl border border-border bg-card p-6">
              <figure>
                <div
                  className="flex gap-1 text-accent"
                  role="img"
                  aria-label="Note : 5 étoiles sur 5"
                >
                  {[0, 1, 2, 3, 4].map((index) => (
                    <Star key={index} className="size-5 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="mt-4 text-[1.02rem]">« {review.text} »</blockquote>
                <figcaption className="mt-4 text-sm">
                  <span className="font-semibold">{review.name}</span>
                  <span className="text-muted-foreground">, {review.place}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>

        <ul className="mt-10 flex flex-col gap-4 border-t border-border pt-8 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-12">
          {guarantees.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-3 font-display text-lg font-bold">
              <Icon className="size-6 shrink-0 text-accent" aria-hidden="true" />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
