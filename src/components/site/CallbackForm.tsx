import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Clock, Mail, Phone } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitCallbackRequest } from "@/lib/callback.functions";
import {
  NEEDS,
  TIME_SLOTS,
  callbackRequestSchema,
  type CallbackRequestInput,
} from "@/lib/callback.schema";
import { business } from "@/lib/site";

type FieldName = keyof CallbackRequestInput;
type Errors = Partial<Record<FieldName, string>>;

const emptyForm: CallbackRequestInput = {
  name: "",
  phone: "",
  city: "",
  need: NEEDS[0],
  timeSlot: TIME_SLOTS[0],
  message: "",
  trap: "",
};

const fieldClass = "h-12 bg-card text-base md:text-base";

export function CallbackForm() {
  const [form, setForm] = useState<CallbackRequestInput>(emptyForm);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const submit = useServerFn(submitCallbackRequest);

  const mutation = useMutation({
    mutationFn: (input: CallbackRequestInput) => submit({ data: input }),
    onSuccess: (result) => {
      if (result.ok) {
        setSent(true);
        setForm(emptyForm);
      }
    },
  });

  const failed = mutation.isError || (mutation.isSuccess && !mutation.data.ok);

  function update<K extends FieldName>(field: K, value: CallbackRequestInput[K]) {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      const { [field]: _removed, ...rest } = current;
      return rest;
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (mutation.isPending) return;
    const parsed = callbackRequestSchema.safeParse(form);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0];
        if (typeof field === "string" && !(field in next)) {
          next[field as FieldName] = issue.message;
        }
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate(form);
  }

  return (
    <section id="contact" className="bg-primary py-16 text-primary-foreground md:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
        <div>
          <p className="text-sm font-semibold tracking-widest text-accent uppercase">
            Formulaire de rappel
          </p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">On vous rappelle rapidement</h2>
          <p className="mt-4 text-primary-foreground/80">
            Laissez-nous votre numéro et quelques mots sur votre besoin. Le rappel et le devis sont
            gratuits.
          </p>

          <ul className="mt-9 space-y-6">
            <li className="flex gap-4">
              <Phone className="mt-1 size-5 shrink-0 text-accent" aria-hidden="true" />
              <div>
                <p className="text-sm text-primary-foreground/70">Téléphone</p>
                <a
                  href={business.phoneHref}
                  className="font-display text-2xl font-extrabold hover:underline"
                >
                  {business.phoneDisplay}
                </a>
              </div>
            </li>
            <li className="flex gap-4">
              <Mail className="mt-1 size-5 shrink-0 text-accent" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-sm text-primary-foreground/70">E-mail</p>
                <a href={`mailto:${business.email}`} className="break-words hover:underline">
                  {business.email}
                </a>
              </div>
            </li>
            <li className="flex gap-4">
              <Clock className="mt-1 size-5 shrink-0 text-accent" aria-hidden="true" />
              <div>
                <p className="text-sm text-primary-foreground/70">Horaires</p>
                {business.hours.map((slot) => (
                  <p key={slot.days}>
                    {slot.days} : {slot.time}
                  </p>
                ))}
              </div>
            </li>
          </ul>
        </div>

        <div className="rounded-3xl bg-background p-6 text-foreground sm:p-9">
          {sent ? (
            <div role="status" className="flex flex-col items-start py-6">
              <CheckCircle2 className="size-12 text-accent" aria-hidden="true" />
              <h3 className="mt-5 text-2xl font-bold">Demande bien reçue</h3>
              <p className="mt-3 text-muted-foreground">
                Merci. Nous vous rappelons sur le créneau que vous avez choisi.
              </p>
              <Button
                type="button"
                variant="outlineNavy"
                className="mt-7 h-11 px-5 text-base font-semibold"
                onClick={() => {
                  setSent(false);
                  mutation.reset();
                }}
              >
                Envoyer une autre demande
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="grid gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="grid gap-2">
                  <Label htmlFor="cb-name" className="text-base">
                    Nom
                  </Label>
                  <Input
                    id="cb-name"
                    name="name"
                    autoComplete="name"
                    maxLength={100}
                    value={form.name}
                    onChange={(event) => update("name", event.target.value)}
                    aria-invalid={errors.name ? true : undefined}
                    aria-describedby={errors.name ? "cb-name-error" : undefined}
                    className={fieldClass}
                  />
                  {errors.name ? (
                    <p id="cb-name-error" className="text-sm font-medium text-destructive">
                      {errors.name}
                    </p>
                  ) : null}
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="cb-phone" className="text-base">
                    Téléphone <span className="text-accent-deep">(obligatoire)</span>
                  </Label>
                  <Input
                    id="cb-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="06 12 34 56 78"
                    maxLength={30}
                    value={form.phone}
                    onChange={(event) => update("phone", event.target.value)}
                    aria-invalid={errors.phone ? true : undefined}
                    aria-describedby={errors.phone ? "cb-phone-error" : undefined}
                    className={fieldClass}
                  />
                  {errors.phone ? (
                    <p id="cb-phone-error" className="text-sm font-medium text-destructive">
                      {errors.phone}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="grid gap-2">
                  <Label htmlFor="cb-city" className="text-base">
                    Commune
                  </Label>
                  <Input
                    id="cb-city"
                    name="city"
                    autoComplete="address-level2"
                    placeholder="Tours, Joué-lès-Tours..."
                    maxLength={100}
                    value={form.city}
                    onChange={(event) => update("city", event.target.value)}
                    className={fieldClass}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="cb-need" className="text-base">
                    Type de besoin
                  </Label>
                  <select
                    id="cb-need"
                    name="need"
                    value={form.need}
                    onChange={(event) => {
                      const value = NEEDS.find((need) => need === event.target.value);
                      if (value) update("need", value);
                    }}
                    className="h-12 w-full rounded-md border border-input bg-card px-3 text-base shadow-xs focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-hidden"
                  >
                    {NEEDS.map((need) => (
                      <option key={need} value={need}>
                        {need}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <fieldset className="grid gap-2">
                <legend className="mb-2 text-base font-medium">Créneau souhaité</legend>
                <div className="grid grid-cols-3 gap-2">
                  {TIME_SLOTS.map((slot) => (
                    <label
                      key={slot}
                      className="flex h-12 cursor-pointer items-center justify-center rounded-md border border-input bg-card px-2 text-center text-[0.95rem] font-medium transition-colors has-checked:border-primary has-checked:bg-primary has-checked:text-primary-foreground has-focus-visible:ring-2 has-focus-visible:ring-ring"
                    >
                      <input
                        type="radio"
                        name="timeSlot"
                        value={slot}
                        checked={form.timeSlot === slot}
                        onChange={() => update("timeSlot", slot)}
                        className="sr-only"
                      />
                      {slot}
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="grid gap-2">
                <Label htmlFor="cb-message" className="text-base">
                  Message <span className="font-normal text-muted-foreground">(facultatif)</span>
                </Label>
                <Textarea
                  id="cb-message"
                  name="message"
                  rows={3}
                  maxLength={1000}
                  value={form.message}
                  onChange={(event) => update("message", event.target.value)}
                  aria-describedby={errors.message ? "cb-message-error" : undefined}
                  className="bg-card text-base md:text-base"
                />
                {errors.message ? (
                  <p id="cb-message-error" className="text-sm font-medium text-destructive">
                    {errors.message}
                  </p>
                ) : null}
              </div>

              <div className="hidden" aria-hidden="true">
                <label htmlFor="cb-site">Site web</label>
                <input
                  id="cb-site"
                  name="site"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.trap}
                  onChange={(event) => update("trap", event.target.value)}
                />
              </div>

              {failed ? (
                <p role="alert" className="rounded-md bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive">
                  Votre demande n'a pas pu être envoyée. Réessayez ou appelez-nous au{" "}
                  {business.phoneDisplay}.
                </p>
              ) : null}

              <Button type="submit" variant="copper" size="xl" disabled={mutation.isPending}>
                {mutation.isPending ? "Envoi en cours..." : "Demander à être rappelé"}
              </Button>
              <p className="text-sm text-muted-foreground">
                Vos informations servent uniquement à vous recontacter au sujet de votre demande.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
