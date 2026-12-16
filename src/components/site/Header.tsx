import { Menu, Phone, X } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { business, navLinks } from "@/lib/site";

import { Logo } from "./Logo";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-5">
        <a href="#top" aria-label="Martin Plomberie, retour en haut de page">
          <Logo />
        </a>

        <nav aria-label="Navigation principale" className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[0.95rem] font-medium text-foreground/80 transition-colors hover:text-accent-deep"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={business.phoneHref}
            className="hidden items-center gap-2 font-display text-lg font-bold whitespace-nowrap text-primary hover:text-accent-deep md:inline-flex"
          >
            <Phone className="size-4.5 text-accent" aria-hidden="true" />
            {business.phoneDisplay}
          </a>
          <Button asChild variant="copper" className="hidden h-11 px-5 text-base font-semibold sm:inline-flex">
            <a href="#contact">Être rappelé</a>
          </Button>
          <Button asChild variant="copper" size="icon" className="size-11 md:hidden">
            <a href={business.phoneHref} aria-label={`Appeler le ${business.phoneDisplay}`}>
              <Phone className="size-5" aria-hidden="true" />
            </a>
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="size-11 hover:bg-secondary hover:text-primary lg:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </Button>
        </div>
      </div>

      {open ? (
        <nav
          id="menu-mobile"
          aria-label="Navigation mobile"
          className="border-t border-border bg-background px-5 py-3 lg:hidden"
        >
          <ul className="flex flex-col">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-lg font-medium"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="py-3">
              <Button asChild variant="copper" size="xl" className="w-full">
                <a href="#contact" onClick={() => setOpen(false)}>
                  Être rappelé
                </a>
              </Button>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
