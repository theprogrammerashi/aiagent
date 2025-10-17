import { Button } from "@workspace/ui/components/button"

export default function CustomerCareSolutionPage() {
  return (
    <>
      <section className="relative">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12 py-12 max-w-5xl">
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Customer Care</h1>
            <p className="mt-2 max-w-2xl text-muted-foreground">
              Resolve routine questions instantly and escalate complex cases with full context to your human team.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">What you get</h2>
              <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-2">
                <li>24/7 answers for FAQs, policies and troubleshooting</li>
                <li>Smart routing and transcripts to your helpdesk</li>
                <li>Voice and chat support across web and messaging apps</li>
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

      <section className="relative">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12 py-12 max-w-5xl">
          <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2">
            <div className="order-1">
              <div className="relative mx-auto w-full max-w-md overflow-hidden bg-background">
                <div className="aspect-[4/3] w-full" />
              </div>
            </div>
            <div className="order-2">
              <h2 className="text-2xl font-semibold sm:text-3xl">Free up time for your team</h2>
              <p className="mt-3 max-w-prose text-sm text-muted-foreground sm:text-base">
                AiStein resolves the majority of conversations automatically so agents can focus on complex cases and VIP customers.
              </p>
              <div className="mt-5">
                <Button className="bg-neutral-900 text-white hover:bg-neutral-800">Book a call</Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12 py-12 max-w-5xl">
          <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2">
            <div className="order-2 md:order-1">
              <h2 className="text-2xl font-semibold sm:text-3xl">Reduce response times</h2>
              <p className="mt-3 max-w-prose text-sm text-muted-foreground sm:text-base">
                Provide immediate answers across channels with consistent quality. Boost CSAT while reducing wait time.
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

      <section className="relative">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12 py-12 max-w-5xl">
          <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2">
            <div className="order-1">
              <div className="relative mx-auto w-full max-w-md overflow-hidden bg-background">
                <div className="aspect-[4/3] w-full" />
              </div>
            </div>
            <div className="order-2">
              <h2 className="text-2xl font-semibold sm:text-3xl">Integrates with all your channels</h2>
              <p className="mt-3 max-w-prose text-sm text-muted-foreground sm:text-base">
                Meet customers on WhatsApp, social and phone. Centralize conversations and hand off to your tools with full transcripts.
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
