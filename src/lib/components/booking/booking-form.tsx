"use client"

import { useId, useState } from "react"
import { packages, vehicleSizes } from "@/lib/data/packages"
import { site } from "@/lib/data/site"
import { ArrowIcon } from "@/lib/components/ui/icons"

export type Place = "lot" | "van" | "gift"

const placeOptions: { id: Place; label: string; hint: string }[] = [
  { id: "lot", label: "At the lot", hint: site.address.street },
  { id: "van", label: "Mobile van", hint: "Pressure washing" },
  { id: "gift", label: "Gift certificate", hint: "For any package" },
]

const fieldClass =
  "mt-1.5 block min-h-12 w-full rounded-btn border border-line bg-surface px-3.5 text-base text-ink placeholder:text-muted/70 focus-visible:border-brand-blue aria-[invalid=true]:border-error"

// TODO: there is no form inbox yet, so the request opens the visitor's messages app addressed
// to the business phone. Swap in a form service once the owner picks where requests go.
type BookingFormProps = {
  initialPlace?: Place
  // The step title is the heading of the form, so match it to the page outline
  headingLevel?: "h2" | "h3"
}

export default function BookingForm({ initialPlace = "lot", headingLevel: Heading = "h3" }: BookingFormProps) {
  const id = useId()
  const [step, setStep] = useState<1 | 2>(1)
  const [place, setPlace] = useState<Place>(initialPlace)
  const [pkg, setPkg] = useState(packages.find((p) => p.popular)?.name ?? packages[0].name)
  const [size, setSize] = useState<string>(vehicleSizes[0].id)
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [when, setWhen] = useState("")
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({})

  function validate() {
    const next: typeof errors = {}
    if (name.trim().length < 2) next.name = "Please enter your name."
    if (phone.replace(/\D/g, "").length < 10) next.phone = "Please enter a 10-digit phone number so we can confirm."
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (step === 1) {
      setStep(2)
      return
    }
    if (!validate()) return

    const sizeLabel = vehicleSizes.find((s) => s.id === size)?.label.toLowerCase()
    const wash = {
      lot: `a ${pkg} for my ${sizeLabel} at the lot`,
      van: "the mobile pressure washing van",
      gift: "a gift certificate",
    }[place]
    const body = [
      `Hi Brooklyn Splash! I'd like to book ${wash}.`,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      when.trim() ? `Best time: ${when.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n")
    // "?&body=" works on both iPhone and Android
    window.location.href = `${site.phone.sms}?&body=${encodeURIComponent(body)}`
  }

  return (
    <form onSubmit={handleSubmit} noValidate aria-labelledby={`${id}-title`} className="rounded-[20px] border border-line bg-surface p-6 sm:p-8">
      <div className="flex items-baseline justify-between gap-4">
        <Heading id={`${id}-title`} className="text-[22px]">
          {step === 1 ? "Your wash" : "Your details"}
        </Heading>
        <p className="text-sm font-bold text-muted" aria-live="polite">
          Step {step} of 2
        </p>
      </div>
      <div aria-hidden="true" className="mt-3 h-1.5 overflow-hidden rounded-full bg-sunk">
        <div className={`h-full rounded-full bg-brand-orange transition-[width] duration-300 ${step === 1 ? "w-1/2" : "w-full"}`} />
      </div>

      {step === 1 ? (
        <div className="mt-6 grid gap-5">
          <fieldset>
            <legend className="text-sm font-bold">Where</legend>
            <div className="mt-1.5 grid gap-2 sm:grid-cols-3">
              {placeOptions.map((option) => (
                <label
                  key={option.id}
                  className="flex min-h-14 cursor-pointer flex-col justify-center rounded-btn border border-line px-3.5 py-2 has-[:checked]:border-navy has-[:checked]:bg-navy has-[:checked]:text-white has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand-orange"
                >
                  <input
                    type="radio"
                    name={`${id}-place`}
                    value={option.id}
                    checked={place === option.id}
                    onChange={() => setPlace(option.id)}
                    className="sr-only"
                  />
                  <span className="font-bold">{option.label}</span>
                  <span className="text-sm opacity-75">{option.hint}</span>
                </label>
              ))}
            </div>
          </fieldset>

          {place === "lot" && (
            <>
              <div>
                <label htmlFor={`${id}-package`} className="text-sm font-bold">
                  Package
                </label>
                <select id={`${id}-package`} value={pkg} onChange={(e) => setPkg(e.target.value)} className={fieldClass}>
                  {packages.map((p) => (
                    <option key={p.name} value={p.name}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor={`${id}-size`} className="text-sm font-bold">
                  Vehicle size
                </label>
                <select id={`${id}-size`} value={size} onChange={(e) => setSize(e.target.value)} className={fieldClass}>
                  {vehicleSizes.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </div>
            </>
          )}

          <button type="submit" className="btn btn-primary group mt-1 w-full">
            Next <ArrowIcon />
          </button>
        </div>
      ) : (
        <div className="mt-6 grid gap-5">
          <div>
            <label htmlFor={`${id}-name`} className="text-sm font-bold">
              Name <span className="font-normal text-muted">(required)</span>
            </label>
            <input
              id={`${id}-name`}
              type="text"
              autoComplete="name"
              autoFocus
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-invalid={errors.name ? true : undefined}
              aria-describedby={errors.name ? `${id}-name-error` : undefined}
              className={fieldClass}
            />
            {errors.name && (
              <p id={`${id}-name-error`} className="mt-1.5 text-sm font-medium text-error">
                {errors.name}
              </p>
            )}
          </div>
          <div>
            <label htmlFor={`${id}-phone`} className="text-sm font-bold">
              Phone <span className="font-normal text-muted">(required)</span>
            </label>
            <input
              id={`${id}-phone`}
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              aria-invalid={errors.phone ? true : undefined}
              aria-describedby={errors.phone ? `${id}-phone-error` : undefined}
              className={fieldClass}
            />
            {errors.phone && (
              <p id={`${id}-phone-error`} className="mt-1.5 text-sm font-medium text-error">
                {errors.phone}
              </p>
            )}
          </div>
          <div>
            <label htmlFor={`${id}-when`} className="text-sm font-bold">
              Best day and time <span className="font-normal text-muted">(optional)</span>
            </label>
            <input
              id={`${id}-when`}
              type="text"
              placeholder="Saturday morning"
              value={when}
              onChange={(e) => setWhen(e.target.value)}
              className={fieldClass}
            />
          </div>

          <div className="mt-1 flex gap-3">
            <button type="button" onClick={() => setStep(1)} className="btn btn-outline">
              Back
            </button>
            <button type="submit" className="btn btn-primary flex-1">
              Text my request
            </button>
          </div>
          <p className="text-sm text-muted">
            This opens your messages app with your request filled in, addressed to {site.phone.display}. Nothing is sent
            until you press send, and we only use your details to confirm your wash.
          </p>
        </div>
      )}
    </form>
  )
}
