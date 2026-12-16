import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";

import { callbackRequestSchema } from "./callback.schema";

export const submitCallbackRequest = createServerFn({ method: "POST" })
  .inputValidator((input) => callbackRequestSchema.parse(input))
  .handler(async ({ data }) => {
    const { name, phone, city, need, timeSlot, message, trap } = data;
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("callback_requests").insert({
      id,
      name,
      phone,
      city: city || null,
      need,
      time_slot: timeSlot,
      message: message || null,
    });
    if (error) {
      console.error("callback request insert failed", error.message);
      return { ok: false as const };
    }
    if (trap) return { ok: true as const }; // robot : enregistré, pas d'e-mail

    const result = await notifyOwner(
      {
        subject: "Nouvelle demande de rappel - Martin Plomberie",
        text: [
          `Nom : ${name}`,
          `Téléphone : ${phone}`,
          `Commune : ${city || "non précisée"}`,
          `Besoin : ${need}`,
          `Créneau souhaité : ${timeSlot}`,
          "",
          message || "(pas de message)",
        ].join("\n"),
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `callback-${id}` },
    );
    console.log("owner notification", JSON.stringify(result));
    return { ok: true as const };
  });
