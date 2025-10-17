import { Button } from "@workspace/ui/components/button"

export default function HotelSolutionPage() {
  return (
    <>
      {/* Intro */}
      <section className="relative">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12 py-12 max-w-5xl">
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Hotel & Hospitality AI</h1>
            <p className="mt-2 max-w-2xl text-muted-foreground">
              Automate booking FAQs, availability, check‑in details and concierge requests via chat, voice and WhatsApp.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">What you get</h2>
              <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-2">
                <li>Instant answers on pricing, availability and amenities</li>
                <li>Automated pre‑arrival, upsell and post‑stay messages</li>
                <li>Seamless handoff to staff for special requests</li>
              </ul>
              <Button className="bg-neutral-900 text-white hover:bg-neutral-800">Book a call</Button>
            </div>
            <div>
              <div className="relative mx-auto w-full max-w-md overflow-hidden bg-background">
                <div className="aspect-[4/3] w-full" />
              </div>
              <p className="mt-2 text-xs text-muted-foreground">Image placeholder — add your hero mockup.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: Always-on assistant */}
      <section className="relative">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12 py-12 max-w-5xl">
          <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2">
            <div className="order-1">
              <div className="relative mx-auto w-full max-w-md overflow-hidden bg-background">
                <div className="aspect-[4/3] w-full" />
              </div>
            </div>
            <div className="order-2">
              <h2 className="text-2xl font-semibold sm:text-3xl">Convert more with an always‑on assistant</h2>
              <p className="mt-3 max-w-prose text-sm text-muted-foreground sm:text-base">
                AiStein connects to your booking engine to answer room and policy questions instantly, send booking links, and guide guests every step of the way.
              </p>
              <div className="mt-5">
                <Button className="bg-neutral-900 text-white hover:bg-neutral-800">Book a call</Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Quotes in chat */}
      <section className="relative">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12 py-12 max-w-5xl">
          <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2">
            <div className="order-2 md:order-1">
              <h2 className="text-2xl font-semibold sm:text-3xl">Send quotes in chat</h2>
              <p className="mt-3 max-w-prose text-sm text-muted-foreground sm:text-base">
                Generate pre‑filled booking links based on guest requests like stay dates, room count and board. Reduce friction and confirm faster.
              </p>
              <div className="mt-5">
                <Button className="bg-neutral-900 text-white hover:bg-neutral-800">Book a call</Button>
              </div>
            </div>
            <div className="order-1 md:order-2">
              <div className="relative mx-auto w-full max-w-md overflow-hidden bg-background">
                <div className="aspect-[4/3] w-full" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Multilingual */}
      <section className="relative">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12 py-12 max-w-5xl">
          <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2">
            <div className="order-1">
              <div className="relative mx-auto w-full max-w-md overflow-hidden bg-background">
                <div className="aspect-[4/3] w-full" />
              </div>
            </div>
            <div className="order-2">
              <h2 className="text-2xl font-semibold sm:text-3xl">Instant responses, in all languages</h2>
              <p className="mt-3 max-w-prose text-sm text-muted-foreground sm:text-base">
                Answer international guests in their language across channels. Provide details on services and availability without delays.
              </p>
              <div className="mt-5">
                <Button className="bg-neutral-900 text-white hover:bg-neutral-800">Book a call</Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
