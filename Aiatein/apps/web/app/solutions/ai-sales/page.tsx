import { Button } from "@workspace/ui/components/button"

export default function AISalesSolutionPage() {
  return (
    <>
      {/* Intro */}
      <section className="relative">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12 py-12 max-w-5xl">
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">AI Sales</h1>
            <p className="mt-2 max-w-2xl text-muted-foreground">
              Qualify, route and follow up with leads automatically. Keep your pipeline warm with timely, personalized outreach.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">What you get</h2>
              <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-2">
                <li>Lead capture and qualification across chat, voice and social</li>
                <li>Automated meetings, reminders and follow‑ups</li>
                <li>CRM sync and analytics on conversion</li>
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

      {/* Section 1: Reduce contact times */}
      <section className="relative">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12 py-12 max-w-5xl">
          <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2">
            <div className="order-1">
              <div className="relative mx-auto w-full max-w-md overflow-hidden bg-background">
                <div className="aspect-[4/3] w-full" />
              </div>
            </div>
            <div className="order-2">
              <h2 className="text-2xl font-semibold sm:text-3xl">Reduce your leads' contact times</h2>
              <p className="mt-3 max-w-prose text-sm text-muted-foreground sm:text-base">
                AiStein integrates with your CRM and campaigns to notify and engage new leads immediately, so your team speaks with prospects faster.
              </p>
              <div className="mt-5">
                <Button className="bg-neutral-900 text-white hover:bg-neutral-800">Book a call</Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Recall only qualified leads */}
      <section className="relative">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12 py-12 max-w-5xl">
          <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2">
            <div className="order-2 md:order-1">
              <h2 className="text-2xl font-semibold sm:text-3xl">Recall only qualified leads</h2>
              <p className="mt-3 max-w-prose text-sm text-muted-foreground sm:text-base">
                AiStein qualifies contacts with smart questions and intent detection, handing sales only the leads that match your criteria.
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

      {/* Section 3: Scale ads and sales */}
      <section className="relative">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12 py-12 max-w-5xl">
          <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2">
            <div className="order-1">
              <div className="relative mx-auto w-full max-w-md overflow-hidden bg-background">
                <div className="aspect-[4/3] w-full" />
              </div>
            </div>
            <div className="order-2">
              <h2 className="text-2xl font-semibold sm:text-3xl">Scale your ads and sales without new resources</h2>
              <p className="mt-3 max-w-prose text-sm text-muted-foreground sm:text-base">
                Make your commercial process more efficient. Automate follow‑ups and re‑engagement to increase pipeline without hiring more reps.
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
