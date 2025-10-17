export default function AppAreaLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="flex min-h-screen">
        <aside className="sticky top-0 hidden h-screen w-16 shrink-0 border-r bg-muted/30 p-2 md:block md:w-56">
          <div className="flex h-full flex-col gap-2">
            <div className="flex items-center gap-2 px-2 py-3">
              <div className="grid size-8 place-items-center rounded-full bg-indigo-600 text-white text-sm">I</div>
              <span className="hidden text-sm font-semibold md:inline">AiStein</span>
            </div>
            <nav className="flex-1 space-y-1">
              <a href="/app/conversations" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-muted">
                <span className="grid size-6 place-items-center rounded bg-background">💬</span>
                <span className="hidden md:inline">Conversations</span>
              </a>
              <a href="/app/automations" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-muted">
                <span className="grid size-6 place-items-center rounded bg-background">🔁</span>
                <span className="hidden md:inline">Automations</span>
              </a>
              <a href="/app/contacts" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-muted">
                <span className="grid size-6 place-items-center rounded bg-background">👤</span>
                <span className="hidden md:inline">Contacts</span>
              </a>
              <a href="/app/ai" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-muted">
                <span className="grid size-6 place-items-center rounded bg-background">🧠</span>
                <span className="hidden md:inline">AI</span>
              </a>
              <a href="#" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-muted">
                <span className="grid size-6 place-items-center rounded bg-background">⚙️</span>
                <span className="hidden md:inline">Settings</span>
              </a>
            </nav>
            <div className="px-3 pb-2 text-xs text-muted-foreground">
              <div className="hidden md:block">
                <div className="mb-1 h-1 w-full rounded bg-muted">
                  <div className="h-1 w-1/3 rounded bg-indigo-500" />
                </div>
                <div className="mb-1 h-1 w-full rounded bg-muted">
                  <div className="h-1 w-1/5 rounded bg-indigo-500" />
                </div>
              </div>
            </div>
          </div>
        </aside>
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
