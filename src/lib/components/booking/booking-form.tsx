"use client"

import { useId, useState } from "react"
import { packages, vehicleSizes, type VehicleSize } from "@/lib/data/packages"
import { site } from "@/lib/data/site"
import { ArrowIcon, GiftIcon, PinIcon, VanIcon } from "@/lib/components/ui/icons"
import { cardStyles } from "@/components/ui/card"
import { cn } from "@/lib/utils"

export type Place = "lot" | "van" | "gift"

const placeOptions: { id: Place; label: string; hint: string; Icon: typeof PinIcon }[] = [
  { id: "lot", label: "At the lot", hint: site.address.street, Icon: PinIcon },
  { id: "van", label: "Mobile van", hint: "Pressure washing", Icon: VanIcon },
  { id: "gift", label: "Gift certificate", hint: "For any package", Icon: GiftIcon },
]

// Choice tiles: a light blue fill and blue border mark the selected one
const choiceClass =
  "cursor-pointer rounded-btn border-2 border-line bg-white transition-colors hover:border-slate-300 has-[:checked]:border-brand-blue has-[:checked]:bg-brand-blue-soft has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand-orange"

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
  const [size, setSize] = useState<VehicleSize>(vehicleSizes[0].id)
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

  const selectedPackage = packages.find((p) => p.name === pkg)
  const sizeName = vehicleSizes.find((s) => s.id === size)?.label
  const summary = { lot: `${pkg}, ${sizeName}`, van: "Mobile pressure washing", gift: "Gift certificate" }[place]
  const summaryPrice = place === "lot" && selectedPackage ? `$${selectedPackage.prices[size]}` : null

  return (
    <form onSubmit={handleSubmit} noValidate aria-labelledby={`${id}-title`} className={cn(cardStyles(), "p-6 sm:p-8")}>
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
        <div className="mt-6 grid gap-6">
          <fieldset>
            <legend className="text-sm font-bold">Where</legend>
            <div className="mt-2 grid gap-2 sm:grid-cols-3">
              {placeOptions.map(({ id: optionId, label, hint, Icon }) => (
                <label key={optionId} className={`${choiceClass} flex min-h-14 items-center gap-3 px-3.5 py-3 sm:flex-col sm:items-start sm:gap-2`}>
                  <input
                    type="radio"
                    name={`${id}-place`}
                    value={optionId}
                    checked={place === optionId}
                    onChange={() => setPlace(optionId)}
                    className="sr-only"
                  />
                  <Icon className="size-6 shrink-0 text-brand-blue" />
                  <span className="leading-tight">
                    <span className="block font-bold">{label}</span>
                    <span className="text-sm text-muted">{hint}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          {place === "lot" && (
            <>
              <fieldset>
                <legend className="text-sm font-bold">Vehicle size</legend>
                <div className="mt-2 grid grid-cols-3 gap-1 rounded-full bg-sunk p-1">
                  {vehicleSizes.map((option) => (
                    <label
                      key={option.id}
                      className="flex min-h-11 cursor-pointer items-center justify-center rounded-full px-2 text-[15px] font-bold text-muted transition-colors hover:text-ink has-[:checked]:bg-navy has-[:checked]:text-white has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand-orange"
                    >
                      <input
                        type="radio"
                        name={`${id}-size`}
                        value={option.id}
                        checked={size === option.id}
                        onChange={() => setSize(option.id)}
                        className="sr-only"
                      />
                      {option.label}
                    </label>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend className="text-sm font-bold">Package</legend>
                <div className="mt-2 grid gap-2">
                  {packages.map((p) => (
                    <label key={p.name} className={`${choiceClass} flex items-center gap-4 px-4 py-3`}>
                      <input
                        type="radio"
                        name={`${id}-package`}
                        value={p.name}
                        checked={pkg === p.name}
                        onChange={() => setPkg(p.name)}
                        className="sr-only"
                      />
                      <span className="min-w-0 flex-1 leading-tight">
                        <span className="flex flex-wrap items-center gap-x-2 font-bold">
                          {p.name}
                          {p.popular && <span className="text-sm font-semibold text-brand-blue">Most popular</span>}
                        </span>
                        <span className="text-sm text-muted">{p.highlights[0]}</span>
                      </span>
                      <span className="shrink-0 font-display text-[22px] text-ink">${p.prices[size]}+</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            </>
          )}

          <button type="submit" className="btn btn-primary group w-full">
            Next: your details <ArrowIcon />
          </button>
        </div>
      ) : (
        <div className="mt-6 grid gap-5">
          <p className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded-btn bg-brand-blue-soft px-4 py-3">
            <span>
              <span className="font-bold">{summary}</span>
              {summaryPrice && <span className="text-muted"> · from {summaryPrice}</span>}
            </span>
            <button type="button" onClick={() => setStep(1)} className="min-h-11 font-bold text-brand-blue underline underline-offset-4">
              Edit
            </button>
          </p>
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
