import { Bath, Droplets, Flame, Thermometer, Waves, Wrench } from "lucide-react";

const services = [
  {
    icon: Droplets,
    title: "Dépannage et fuites",
    text: "Recherche de fuite, réparation de tuyaux, joints et raccords, remise en eau.",
    price: "89 €",
  },
  {
    icon: Waves,
    title: "Débouchage de canalisations",
    text: "Évier, douche, WC ou colonne bouchés : débouchage manuel ou haute pression.",
    price: "110 €",
  },
  {
    icon: Flame,
    title: "Chauffe-eau et ballon d'eau chaude",
    text: "Remplacement, pose et entretien de chauffe-eau électriques et thermodynamiques.",
    price: "390 €",
  },
  {
    icon: Wrench,
    title: "Robinetterie et WC",
    text: "Mitigeurs, mécanismes de chasse, WC suspendus, lave-mains et raccordements.",
    price: "75 €",
  },
  {
    icon: Bath,
    title: "Rénovation de salle de bain",
    text: "Douche à l'italienne, meuble vasque, baignoire : de la dépose à la finition.",
    price: "4 900 €",
  },
  {
    icon: Thermometer,
    title: "Chauffage et radiateurs",
    text: "Pose et remplacement de radiateurs, purge et désembouage du circuit.",
    price: "180 €",
  },
];

const rates = [
  { label: "Déplacement", value: "35 €", note: "Tours et 15 km autour" },
  { label: "Main-d'oeuvre", value: "55 € / h", note: "prix TTC, hors fournitures" },
  { label: "Devis", value: "Gratuit", note: "avant toute intervention" },
];

export function Services() {
  return (
    <section id="services" className="bg-card py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-widest text-accent-deep uppercase">
            Services et tarifs
          </p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            Tout ce qu'un plombier fait chez vous, à prix clair
          </h2>
          <p className="mt-4 text-muted-foreground">
            Les prix « à partir de » sont indicatifs. Le montant exact vous est donné par devis
            avant le début des travaux.
          </p>
        </div>

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, title, text, price }) => (
            <li
              key={title}
              className="flex flex-col rounded-2xl border border-border bg-background p-6 transition-shadow hover:shadow-soft"
            >
              <span className="flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-xl font-bold">{title}</h3>
              <p className="mt-2 flex-1 text-[0.95rem] text-muted-foreground">{text}</p>
              <p className="mt-5 border-t border-border pt-4 text-sm text-muted-foreground">
                À partir de{" "}
                <span className="font-display text-2xl font-extrabold text-accent-deep">
                  {price}
                </span>
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-10 rounded-2xl bg-primary p-7 text-primary-foreground md:p-9">
          <h3 className="text-2xl font-bold">Nos tarifs en clair</h3>
          <dl className="mt-6 grid gap-6 sm:grid-cols-3">
            {rates.map((rate) => (
              <div key={rate.label} className="border-l-2 border-accent pl-5">
                <dt className="text-sm text-primary-foreground/75">{rate.label}</dt>
                <dd className="mt-1 font-display text-3xl font-extrabold">{rate.value}</dd>
                <dd className="mt-1 text-sm text-primary-foreground/75">{rate.note}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
