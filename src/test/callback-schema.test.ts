import { describe, expect, it } from "vitest";

import { callbackRequestSchema } from "@/lib/callback.schema";

const valid = {
  name: "Claire Dubois",
  phone: "06 12 34 56 78",
  city: "",
  need: "Fuite ou dépannage",
  timeSlot: "Matin",
  message: "",
  trap: "",
};

describe("demande de rappel", () => {
  it("accepte une demande avec seulement nom, téléphone, besoin et créneau", () => {
    const result = callbackRequestSchema.safeParse(valid);
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.phone).toBe("0612345678");
  });

  it("refuse une demande sans téléphone", () => {
    expect(callbackRequestSchema.safeParse({ ...valid, phone: "" }).success).toBe(false);
  });

  it("refuse un numéro qui n'est pas un téléphone français", () => {
    expect(callbackRequestSchema.safeParse({ ...valid, phone: "12345" }).success).toBe(false);
  });

  it("refuse un créneau inconnu", () => {
    expect(callbackRequestSchema.safeParse({ ...valid, timeSlot: "Nuit" }).success).toBe(false);
  });
});
