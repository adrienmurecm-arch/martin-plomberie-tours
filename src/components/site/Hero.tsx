import { BadgeCheck, MapPin, Phone, ReceiptText } from "lucide-react";

import heroPhoto from "@/assets/hero-plombier.jpg.asset.json";
import { Button } from "@/components/ui/button";
import { business } from "@/lib/site";

const reassurances = [
  { icon: BadgeCheck, label: "Devis gratuit" },
  { icon: ReceiptText, label: "Tarifs annoncés à l'avance" },
  { icon: MapPin, label: "Artisan local" },
];

export function Hero() {
  return (
    <section id="top" className="mx-auto max-w-6xl px-5 pt-10 pb-16 md:pt-16 md:pb-24">
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-1.5 text-sm font-semibold text-primary">
            <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
            Plombier à Tours et alentours
          </p>
          <h1 className="mt-5 text-4xl font-extrabold text-balance sm:text-5xl lg:text-[3.5rem]">
            Votre plombier à Tours et jusqu'à {business.radiusKm} km alentour
          </h1>
          <p className="mt-5 max-w-xl text-lg text-muted-foreground">
            Dépannage, installation et rénovation. Devis gratuit, intervention rapide et prix
            annoncés avant de commencer.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="copper" size="xl">
              <a href="#contact">Être rappelé gratuitement</a>
            </Button>
            <Button asChild variant="outlineNavy" size="xl">
              <a href={business.phoneHref}>
                <Phone aria-hidden="true" />
                Appeler le {business.phoneDisplay}
              </a>
            </Button>
          </div>

          <ul className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-7">
            {reassurances.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2 text-[0.95rem] font-medium">
                <Icon className="size-5 shrink-0 text-accent" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div
            className="absolute -right-3 -bottom-3 h-2/3 w-2/3 rounded-3xl bg-accent sm:-right-5 sm:-bottom-5"
            aria-hidden="true"
          />
          <img
            src={heroPhoto.url}
            alt="Plombier de Martin Plomberie resserrant un raccord en cuivre sous un lavabo"
            width={1152}
            height={1440}
            fetchPriority="high"
            className="relative aspect-4/5 w-full rounded-3xl object-cover shadow-soft"
          />
          <div className="absolute -left-2 top-6 rounded-2xl bg-card px-5 py-4 shadow-soft sm:-left-6">
            <p className="font-display text-2xl leading-none font-extrabold text-primary">4,9/5</p>
            <p className="mt-1 text-sm text-muted-foreground">sur 180 avis clients</p>
          </div>
        </div>
      </div>
    </section>
  );
}
