"use client"

import { useState } from "react"
import { Button } from "@workspace/ui/components/button"

const steps = [
  {
    key: "omnichannel",
    title: "Omnichannel",
    blurb:
      "AiStein connects across website, WhatsApp, Instagram, Messenger, email and phone to meet customers where they are.",
    details:
      "Our AI assistant centralizes and automates conversations on every channel, ensuring fast, consistent responses 24/7.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v18"/><path d="M3 12h18"/><circle cx="19" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="5" cy="5" r="2"/><circle cx="19" cy="19" r="2"/></svg>
    ),
    image: "/how/omnichannel.png",
  },
  {
    key: "analytics",
    title: "Analytics",
    blurb:
      "Real‑time insights to monitor volume, resolution, CSAT and revenue opportunities.",
    details:
      "Dashboards quantify impact across channels so you can optimize flows and team coverage in minutes, not weeks.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v18h18"/><path d="M7 13v5"/><path d="M12 9v9"/><path d="M17 5v13"/></svg>
    ),
    image: "/how/analytics.png",
  },
  {
    key: "control",
    title: "Control",
    blurb:
      "Fine‑grained guardrails, workflows and approvals keep your brand on‑voice and compliant.",
    details:
      "Configure intents, knowledge, escalation rules and business hours. Ship updates safely with versioned changes.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 1l3 5 6 1-4 4 1 6-6-3-6 3 1-6-4-4 6-1 3-5z"/></svg>
    ),
    image: "/how/control.png",
  },
  {
    key: "assistance",
    title: "Assistance",
    blurb:
      "Human handoff when needed with full transcripts and context for seamless service.",
    details:
      "Route conversations to your team via email, CRM or helpdesk. Agents pick up with history and suggested replies.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
    ),
    image: "/how/assistance.png",
  },
] as const

export function HowWeWork() {
  const [active, setActive] = useState<typeof steps[number]["key"]>("omnichannel")

  const current = steps.find((s) => s.key === active)!

  return (
    <section id="how-we-work" className="relative">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 py-16 max-w-5xl">
        <h2 className="mb-6 text-center text-3xl font-bold tracking-tight sm:text-4xl">How AiStein works</h2>
        <div className="rounded-2xl border bg-background/50 p-2 shadow-sm sm:p-3">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b px-2 py-2 sm:px-4">
            {steps.map((s) => {
              const isActive = s.key === active
              return (
                <button
                  key={s.key}
                  onClick={() => setActive(s.key)}
                  className={`flex items-center gap-2 rounded-md px-2 py-2 text-sm font-medium transition-colors sm:px-3 ${isActive ? "text-indigo-600" : "text-muted-foreground hover:text-foreground"}`}
                >
                  <span className="text-indigo-600">{s.icon}</span>
                  <span>{s.title}</span>
                </button>
              )
            })}
          </div>

          <div className="grid grid-cols-1 items-center gap-8 px-2 py-6 sm:px-4 md:grid-cols-2">
            <div className="order-2 md:order-1">
              <h3 className="text-xl font-semibold">{current.blurb}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{current.details}</p>
              <div className="mt-5">
                <Button className="bg-neutral-900 text-white hover:bg-neutral-800">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.66 12.66 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.66 12.66 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                  Book a call
                  </Button>
              </div>
            </div>
            <div className="order-1 md:order-2">
              <div className="relative mx-auto w-full max-w-md overflow-hidden rounded-xl border bg-background shadow-sm">
                <div className="aspect-[4/3] w-full">
                  
                  <img src={current.image} alt={current.title} className="h-full w-full object-cover" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
