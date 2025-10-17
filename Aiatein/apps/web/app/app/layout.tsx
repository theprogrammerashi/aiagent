export default function AppAreaLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="flex min-h-screen">
        <aside className="sticky top-0 hidden h-screen w-16 shrink-0 border-r bg-muted/30 p-2 md:block md:w-44">
          <div className="flex h-full flex-col">
            <nav className="flex-1 space-y-1 overflow-y-auto">
              <a href="/app/ai" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-muted">
                <span className="grid size-6 place-items-center rounded bg-background">🧠</span>
                <span className="hidden md:inline">AI</span>
              </a>
              <a href="/app/analytics" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-muted">
                <span className="grid size-6 place-items-center rounded bg-background">📊</span>
                <span className="hidden md:inline">Analytics</span>
              </a>
              <a href="/app/conversations" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-muted">
                <span className="grid size-6 place-items-center rounded bg-background">💬</span>
                <span className="hidden md:inline">Conversations</span>
              </a>
              <a href="/app/automations" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-muted">
                <span className="grid size-6 place-items-center rounded bg-background">🔁</span>
                <span className="hidden md:inline">Automations</span>
              </a>
              <a href="/app/campaigns" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-muted">
                <span className="grid size-6 place-items-center rounded bg-background">📣</span>
                <span className="hidden md:inline">Campaigns</span>
              </a>
              <a href="/app/contacts" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-muted">
                <span className="grid size-6 place-items-center rounded bg-background">👤</span>
                <span className="hidden md:inline">Contacts</span>
              </a>
              <a href="#" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-muted">
                <span className="grid size-6 place-items-center rounded bg-background">⚙️</span>
                <span className="hidden md:inline">Settings</span>
              </a>
            </nav>
            <div className="mt-auto space-y-1 px-2 pb-2 text-xs text-muted-foreground">
              <a href="#" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-muted">
                <span className="grid size-6 place-items-center rounded bg-background">❓</span>
                <span className="hidden md:inline">Get help</span>
              </a>
              <a href="#" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-muted">
                <span className="grid size-6 place-items-center rounded bg-background">🔔</span>
                <span className="hidden md:inline">Notifications</span>
              </a>
              <a href="/app/profile" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-muted">
                <span className="grid size-6 place-items-center rounded-full bg-indigo-600 text-white">I</span>
                <span className="hidden md:inline">Profile</span>
              </a>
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
