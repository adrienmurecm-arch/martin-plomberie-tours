import { createFileRoute } from "@tanstack/react-router";

import { CallbackForm } from "@/components/site/CallbackForm";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Proofs } from "@/components/site/Proofs";
import { Services } from "@/components/site/Services";
import { Zone } from "@/components/site/Zone";

const title = "Martin Plomberie | Plombier à Tours et 15 km alentour";
const description =
  "Plombier à Tours : dépannage, débouchage, chauffe-eau, salle de bain et chauffage. Intervention jusqu'à 15 km autour de Tours, devis gratuit, rappel rapide.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Services />
        <Proofs />
        <Zone />
        <CallbackForm />
      </main>
      <Footer />
    </div>
  );
}
