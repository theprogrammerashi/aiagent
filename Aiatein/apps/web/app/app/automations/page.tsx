export default function AutomationsPage() {
  return (
    <div className="grid min-h-[60vh] grid-cols-1 md:grid-cols-[260px_1fr] lg:grid-cols-[300px_1fr]">
      {/* Left list */}
      <aside className="hidden border-r bg-background md:block">
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between px-4 py-3">
            <div className="text-sm font-semibold">Automations</div>
            <div className="flex items-center gap-2">
              <button className="rounded-md bg-background px-2 py-1.5 text-xs shadow-sm ring-1 ring-inset ring-muted">🔍</button>
              <button className="rounded-md bg-foreground px-2.5 py-1.5 text-xs text-background">+</button>
            </div>
          </div>
          <nav className="flex-1 space-y-1 px-2">
            {["Call Outbound – Lead Generation FB","Call Outbound – Lista Contatti"].map((n,i)=> (
              <button key={n} className={`block w-full rounded-md px-3 py-2 text-left text-sm hover:bg-muted ${i===0?"bg-muted":""}`}>{n}</button>
            ))}
          </nav>
        </div>
      </aside>

      {/* Canvas */}
      <section className="flex min-h-[60vh] flex-col">
        <div className="flex flex-wrap items-center gap-2 border-b p-3 lg:p-4">
          <h1 className="text-lg font-semibold">Call Outbound – Lead Generation FB</h1>
          <div className="ml-auto flex items-center gap-2">
            <button className="rounded-md bg-background px-3 py-1.5 text-xs shadow-sm ring-1 ring-inset ring-muted">Executions</button>
            <label className="flex items-center gap-2 text-xs text-muted-foreground"><input type="checkbox" /> Disabled</label>
            <button className="rounded-md bg-background px-2 py-1.5 text-xs shadow-sm ring-1 ring-inset ring-muted">⋮</button>
          </div>
        </div>

        <div className="relative flex-1 overflow-auto">
          <div className="min-h-[600px] w-full bg-[radial-gradient(circle_at_1px_1px,_theme(colors.muted)_1px,_transparent_0)] [background-size:24px_24px]">
            <div className="mx-auto max-w-4xl p-6">
              {/* Block 1 */}
              <div className="mx-auto w-full max-w-md rounded-md border border-red-300 bg-background p-4 shadow-sm">
                <div className="mb-1 text-sm font-medium">🔵 Facebook Leads</div>
                <div className="text-xs text-muted-foreground">1. Select event</div>
              </div>

              <div className="my-4 flex justify-center text-muted-foreground">+</div>

              {/* Block 2 */}
              <div className="mx-auto w-full max-w-md rounded-md border border-red-300 bg-background p-4 shadow-sm">
                <div className="mb-1 text-sm font-medium">📞 Outbound call</div>
                <div className="text-xs text-muted-foreground">2. Phone number trigger field: whatsapp</div>
              </div>

              <div className="my-4 flex justify-center text-muted-foreground">+</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
