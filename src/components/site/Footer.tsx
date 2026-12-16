import { business, navLinks } from "@/lib/site";

import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-primary-foreground/15 bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo onDark />
          <p className="mt-4 text-[0.95rem] text-primary-foreground/75">
            Plombier à {business.city}. Dépannage, installation et rénovation, jusqu'à{" "}
            {business.radiusKm} km autour de {business.city}.
          </p>
        </div>

        <div>
          <h2 className="font-display text-base font-bold">Coordonnées</h2>
          <address className="mt-4 space-y-2 text-[0.95rem] text-primary-foreground/80 not-italic">
            <p>{business.address}</p>
            <p>
              <a href={business.phoneHref} className="hover:underline">
                {business.phoneDisplay}
              </a>
            </p>
            <p>
              <a href={`mailto:${business.email}`} className="break-words hover:underline">
                {business.email}
              </a>
            </p>
          </address>
        </div>

        <div>
          <h2 className="font-display text-base font-bold">Horaires</h2>
          <ul className="mt-4 space-y-2 text-[0.95rem] text-primary-foreground/80">
            {business.hours.map((slot) => (
              <li key={slot.days}>
                {slot.days}
                <br />
                {slot.time}
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Liens rapides">
          <h2 className="font-display text-base font-bold">Liens rapides</h2>
          <ul className="mt-4 space-y-2 text-[0.95rem] text-primary-foreground/80">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="hover:underline">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-primary-foreground/15">
        <div className="mx-auto max-w-6xl space-y-1 px-5 py-6 text-sm text-primary-foreground/70">
          <p>
            © {new Date().getFullYear()} {business.name}. Entreprise individuelle, SIRET{" "}
            {business.siret}. Siège : {business.address}.
          </p>
          <p>Site de démonstration : entreprise, coordonnées, tarifs et avis fictifs.</p>
        </div>
      </div>
    </footer>
  );
}
