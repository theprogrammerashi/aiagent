"use client"

import { useState } from "react"
import { Button } from "@workspace/ui/components/button"

const items = [
  {
    key: "chatbot",
    title: "Chatbot AI",
    desc:
      "Always-on assistants for website and chat that resolve routine queries instantly across web and mobile.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 8V2h6"/><path d="m2 2 7 7"/><path d="M22 16v6h-6"/><path d="m15 15 7 7"/><path d="M2 16v6h6"/><path d="m2 22 7-7"/><path d="M22 8V2h-6"/><path d="m15 9 7-7"/></svg>
    ),
  },
  {
    key: "voice",
    title: "Call Center AI",
    desc:
      "Voice agents that answer, route, and follow up 24/7 so your human team can focus on complex cases.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.66 12.66 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.66 12.66 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
    ),
  },
  {
    key: "smm",
    title: "Social Media Marketing",
    desc:
      "Automated outreach and prompt responses on social platforms to grow followers, qualify leads, and boost engagement.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.27 4.27 0 0 0 1.87-2.37 8.48 8.48 0 0 1-2.7 1.03A4.23 4.23 0 0 0 16 4a4.24 4.24 0 0 0-4.23 4.24c0 .33.04.65.1.96A12 12 0 0 1 3 5.15a4.23 4.23 0 0 0 1.31 5.65 4.18 4.18 0 0 1-1.92-.53v.05a4.24 4.24 0 0 0 3.39 4.15 4.25 4.25 0 0 1-1.91.07 4.24 4.24 0 0 0 3.95 2.94A8.5 8.5 0 0 1 2 19.54 12 12 0 0 0 8.29 21c7.55 0 11.68-6.26 11.68-11.68 0-.18 0-.36-.01-.54A8.34 8.34 0 0 0 22.46 6z"/></svg>
    ),
  },
] as const

export function Solutions() {
  const [active, setActive] = useState<typeof items[number]["key"]>("chatbot")
  const imageByKey: Record<string, string> = {
    chatbot: "/solutions/chatbot.png",
    voice: "/solutions/voice.png",
    smm: "/solutions/smm.png",
  }

  return (
    <section id="solutions" className="relative">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 py-16 max-w-5xl">
        <h2 className="mb-10 text-center text-3xl font-bold tracking-tight sm:text-4xl">Our Solutions</h2>
        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-2">
          {/* Left: clickable list */}
          <div className="space-y-6">
            {items.map((it) => {
              const isActive = it.key === active
              return (
                <button
                  key={it.key}
                  className={
                    "group flex w-full items-start gap-4 rounded-md text-left transition-colors " +
                    (isActive ? "bg-indigo-50/60" : "hover:bg-muted")
                  }
                  onClick={() => setActive(it.key)}
                >
                  <div className={`mt-3 h-12 w-2 rounded bg-indigo-600 ${isActive ? "opacity-100" : "opacity-0 group-hover:opacity-40"}`} />
                  <div className="mt-1 rounded-full bg-indigo-100 p-2 text-indigo-600">{it.icon}</div>
                  <div className="flex-1 py-2">
                    <h3 className="text-lg font-semibold">{it.title}</h3>
                    {isActive ? (
                      <p className="mt-1 max-w-md text-sm text-muted-foreground">{it.desc}</p>
                    ) : null}
                  </div>
                </button>
              )
            })}
            <div className="flex justify-center pt-2">
              <Button className="rounded-full bg-neutral-900 px-6 text-white hover:bg-neutral-800" size="lg">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.66 12.66 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.66 12.66 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                Book a call
              </Button>
            </div>
          </div>

          {/* Right: image */}
          <div className="relative">
            <div className="relative mx-auto w-full max-w-md overflow-hidden rounded-2xl border bg-background shadow-lg">
              {
                
              }
              {imageByKey[active] ? (
                
                <img
                  src={imageByKey[active]}
                  alt={active}
                  className="h-auto w-full object-cover"
                />
              ) : (
                <div className="flex h-48 items-center justify-center p-6 text-center text-sm text-muted-foreground">
                  Add your solution image here
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
