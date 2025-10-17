export default function ConversationsPage() {
  return (
    <div className="grid min-h-screen grid-cols-1 md:grid-cols-[280px_1fr] lg:grid-cols-[320px_1fr]">
      <aside className="hidden border-r bg-background md:block">
        <div className="flex h-full flex-col">
          <div className="px-4 py-3 text-sm font-semibold">Conversations</div>
          <div className="px-4">
            <div className="mb-3 text-xs font-medium text-muted-foreground">Assigned to me</div>
            <div className="space-y-1">
              <button className="w-full rounded-md px-2 py-1.5 text-left text-sm hover:bg-muted">Open</button>
              <button className="w-full rounded-md px-2 py-1.5 text-left text-sm hover:bg-muted">Closed</button>
            </div>
          </div>
          <div className="px-4 py-4">
            <details className="group">
              <summary className="cursor-pointer list-none text-xs font-medium text-muted-foreground">Colleagues</summary>
              <div className="mt-2 space-y-1">
                <button className="w-full rounded-md px-2 py-1.5 text-left text-sm hover:bg-muted">Team inbox</button>
              </div>
            </details>
          </div>
          <div className="mt-auto space-y-3 px-4 pb-4">
            <div className="text-xs font-medium text-muted-foreground">Folders</div>
            <div className="rounded-md border">
              <button className="flex w-full items-center justify-between px-3 py-2 text-left text-sm hover:bg-muted">
                <span>All folders</span>
                <span>+</span>
              </button>
            </div>
          </div>
        </div>
      </aside>
      <section className="flex min-h-[60vh] flex-col">
        <div className="flex items-center gap-3 border-b p-3 lg:p-4">
          <div className="text-sm font-semibold">Assigned to me</div>
          <div className="ml-auto flex items-center gap-2 text-sm text-muted-foreground">
            <select className="rounded-md border bg-background px-2 py-1 text-xs outline-none">
              <option>Open</option>
              <option>Closed</option>
            </select>
            <select className="rounded-md border bg-background px-2 py-1 text-xs outline-none">
              <option>From the most recent</option>
              <option>From the oldest</option>
            </select>
          </div>
        </div>
        <div className="grid flex-1 grid-cols-1 lg:grid-cols-2">
          <div className="flex items-center justify-center border-r p-6 text-sm text-muted-foreground">
            No conversation found
          </div>
          <div className="hidden lg:block" />
        </div>
      </section>
    </div>
  )
}
