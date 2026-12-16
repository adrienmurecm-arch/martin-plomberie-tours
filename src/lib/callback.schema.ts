import { z } from "zod";

export const NEEDS = [
  "Fuite ou dépannage",
  "Débouchage",
  "Chauffe-eau",
  "Robinetterie ou WC",
  "Salle de bain",
  "Chauffage",
  "Autre",
] as const;

export const TIME_SLOTS = ["Matin", "Après-midi", "Soir"] as const;

// Numéro français : 10 chiffres commençant par 0, ou +33 / 0033 suivi de 9 chiffres.
const FRENCH_PHONE = /^(?:\+33|0033|0)[1-9]\d{8}$/;

export const callbackRequestSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { message: "Indiquez votre nom." })
    .max(100, { message: "Le nom est trop long." }),
  phone: z
    .string()
    .trim()
    .min(1, { message: "Le téléphone est obligatoire." })
    .max(30, { message: "Numéro trop long." })
    .transform((value) => value.replace(/[\s.\-()]/g, ""))
    .refine((value) => FRENCH_PHONE.test(value), {
      message: "Entrez un numéro français valide, par exemple 06 12 34 56 78.",
    }),
  city: z.string().trim().max(100, { message: "Le nom de la commune est trop long." }),
  need: z.enum(NEEDS, { message: "Choisissez un type de besoin." }),
  timeSlot: z.enum(TIME_SLOTS, { message: "Choisissez un créneau." }),
  message: z.string().trim().max(1000, { message: "Le message est limité à 1000 caractères." }),
  // Champ caché : une personne le laisse vide, un robot le remplit.
  trap: z.string().max(200),
});

export type CallbackRequestInput = z.input<typeof callbackRequestSchema>;
