import { Button } from "@workspace/ui/components/button"

export default function EcommerceSolutionPage() {
  return (
    <>
      {/* Intro */}
      <section className="relative">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12 py-12 max-w-5xl">
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Ecommerce AI</h1>
            <p className="mt-2 max-w-2xl text-muted-foreground">
              Convert more shoppers with instant answers, proactive product guidance, and automated order support across chat, voice and social.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">What you get</h2>
              <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-2">
                <li>Automated FAQs, returns, shipping and order tracking</li>
                <li>Product recommendations and cart recovery</li>
                <li>WhatsApp, Instagram, website and email coverage</li>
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
                AiStein connects to your product catalog and policies to answer questions instantly and guide customers to purchase, 24/7.
              </p>
              <div className="mt-5">
                <Button className="bg-neutral-900 text-white hover:bg-neutral-800">Book a call</Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: WhatsApp automations */}
      <section className="relative">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12 py-12 max-w-5xl">
          <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2">
            <div className="order-2 md:order-1">
              <h2 className="text-2xl font-semibold sm:text-3xl">Automations and campaigns on WhatsApp</h2>
              <p className="mt-3 max-w-prose text-sm text-muted-foreground sm:text-base">
                Create automated flows and launch broadcast campaigns to reach your customers at scale — recover carts, announce drops and promote offers.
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

      {/* Section 3: Post‑purchase support */}
      <section className="relative">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12 py-12 max-w-5xl">
          <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2">
            <div className="order-1">
              <div className="relative mx-auto w-full max-w-md overflow-hidden bg-background">
                <div className="aspect-[4/3] w-full" />
              </div>
            </div>
            <div className="order-2">
              <h2 className="text-2xl font-semibold sm:text-3xl">Speed up your post‑purchase support</h2>
              <p className="mt-3 max-w-prose text-sm text-muted-foreground sm:text-base">
                Automate order tracking, returns, exchanges and FAQs in real time. Reduce waiting and free your team from repetitive requests.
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
