import { Button } from "@workspace/ui/components/button"
import { Solutions } from "@/components/solutions"
import { HowWeWork } from "@/components/how-we-work"

export default function Page() {
  return (
    <>
    <section className="relative">
      <div className="container mx-auto grid grid-cols-1 items-center gap-10 px-6 sm:px-8 lg:px-12 py-12 md:grid-cols-2 md:py-20 max-w-5xl lg:gap-14">
        <div className="space-y-6">
          <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Free your team with an <span className="text-indigo-600">AI Agent</span> for customer conversations
          </h1>
          <p className="max-w-xl text-base text-muted-foreground sm:text-lg">
            Meet the voice and chat assistant that handles routine queries instantly, 24/7. Speed up responses, keep quality high, and never miss an opportunity.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Button className="bg-neutral-900 text-white hover:bg-neutral-800" size="lg">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.66 12.66 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.66 12.66 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              Book a call
            </Button>
            <Button variant="outline" className="border-indigo-200 text-indigo-600 hover:bg-indigo-50" size="lg">
              Try the bot
            </Button>
          </div>
        </div>
        <div className="relative">
          <div className="relative mx-auto w-full max-w-md rounded-2xl border bg-background p-4 shadow-lg">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-indigo-100" />
              <div className="space-y-1">
                <p className="text-sm font-medium">Sales Team</p>
                <p className="text-xs text-muted-foreground">Live preview</p>
              </div>
            </div>
            <div className="mt-4 space-y-3">
              <div className="max-w-[80%] rounded-xl bg-muted px-3 py-2 text-sm">Hi, I\'m your virtual assistant. How can I help today?</div>
              <div className="ml-auto max-w-[80%] rounded-xl bg-indigo-600 px-3 py-2 text-sm text-white">I\'d like to book a demo.</div>
              <div className="max-w-[80%] rounded-xl bg-muted px-3 py-2 text-sm">Great! Choose a time that suits you and I\'ll lock it in.</div>
            </div>
          </div>
          <div className="pointer-events-none absolute -right-10 -top-10 hidden h-40 w-40 rounded-full bg-indigo-200/60 blur-3xl md:block" />
        </div>
      </div>
    </section>
    {/* Features section */}
    <section className="relative">
      <div className="container mx-auto grid grid-cols-1 items-start gap-10 px-6 sm:px-8 lg:px-12 py-12 md:grid-cols-2 md:py-16 max-w-5xl lg:gap-16">
        <div className="space-y-5">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Revolutionize your <span className="text-indigo-600">customer service</span> with AiStein
          </h2>
          <p className="max-w-xl text-base text-muted-foreground">
            AiStein automates support across channels, resolving routine conversations instantly so your team can focus on what matters.
          </p>
          <Button className="bg-neutral-900 text-white hover:bg-neutral-800" size="lg">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.66 12.66 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.66 12.66 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            Book a call
            </Button>
        </div>
        <div className="grid gap-6">
          <div className="flex items-start gap-3">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-1 text-indigo-600"><path d="M13 2H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h7a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2z"></path><path d="M22 12h-4"></path><path d="M7 22H4a2 2 0 0 1-2-2v-3"></path><path d="M22 2v4"></path><path d="M2 2l20 20"></path></svg>
            <div>
              <h3 className="font-semibold">Provide immediate answers</h3>
              <p className="text-sm text-muted-foreground">Deliver accurate, automated responses instantly without waiting for an agent.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-1 text-indigo-600"><path d="M3 3h18v18H3z"></path><path d="M3 9h18"></path><path d="M9 21V9"></path></svg>
            <div>
              <h3 className="font-semibold">Reduce time and cost</h3>
              <p className="text-sm text-muted-foreground">Automate repetitive interactions on phone and chat, freeing up your team.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-1 text-indigo-600"><path d="m12 2 3 7h7l-5.5 4 2 7-6.5-4.5L5.5 20l2-7L2 9h7z"></path></svg>
            <div>
              <h3 className="font-semibold">Never miss opportunities</h3>
              <p className="text-sm text-muted-foreground">Capture leads 24/7 with a reliable assistant that never sleeps.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
    {/* Stats section */}
    <section className="relative">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 py-8 max-w-5xl">
        <div className="grid grid-cols-2 gap-6 border-y py-10 text-center sm:grid-cols-4">
          <div className="space-y-1">
            <div className="text-2xl font-extrabold text-indigo-600 sm:text-3xl">+80%</div>
            <p className="text-sm text-muted-foreground">Conversations managed with AI</p>
          </div>
          <div className="space-y-1">
            <div className="text-2xl font-extrabold text-indigo-600 sm:text-3xl">+40%</div>
            <p className="text-sm text-muted-foreground">Resources saved in Support</p>
          </div>
          <div className="space-y-1">
            <div className="text-2xl font-extrabold text-indigo-600 sm:text-3xl">+25%</div>
            <p className="text-sm text-muted-foreground">New contacts generated</p>
          </div>
          <div className="space-y-1">
            <div className="text-2xl font-extrabold text-indigo-600 sm:text-3xl">+98%</div>
            <p className="text-sm text-muted-foreground">Average CSAT</p>
          </div>
        </div>
      </div>
    </section>
    <Solutions />
    <HowWeWork />
    </>
  )
}

