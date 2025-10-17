export default function AnalyticsPage() {
  return (
    <div className="p-4">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-xl font-semibold">Analytics</h1>
        <div>
          <button className="rounded-md border bg-background px-3 py-2 text-sm">Last week</button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {["New Conversations", "Closed Conversations", "Reopened Conversations", "Clicked Links"].map((label, i) => (
          <div key={label} className="rounded-md border p-4">
            <div className="mb-2 flex items-center justify-between text-sm font-medium">
              <span>{label}</span>
              <button className="rounded p-1 text-xs hover:bg-muted">⋮</button>
            </div>
            <div className="h-24 rounded bg-muted/40" />
            <div className="mt-2 text-sm text-muted-foreground">0</div>
          </div>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-md border p-4">
          <div className="mb-2 flex items-center justify-between text-sm font-medium">
            <span>Closed Conversations by Operators</span>
            <button className="rounded p-1 text-xs hover:bg-muted">⋮</button>
          </div>
          <div className="h-56 w-full rounded bg-muted/40" />
        </div>
        <div className="rounded-md border p-4">
          <div className="mb-2 flex items-center justify-between text-sm font-medium">
            <span>Timeline</span>
            <button className="rounded p-1 text-xs hover:bg-muted">⋮</button>
          </div>
          <div className="h-56 w-full rounded bg-muted/40" />
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-md border p-4">
          <div className="mb-2 flex items-center justify-between text-sm font-medium">
            <span>Conversations per Channel</span>
          </div>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-muted-foreground sm:grid-cols-3">
            {["WhatsApp","Email","Web","Messenger","Instagram","Slack","HubSpot","Phone"].map((n)=> (
              <li key={n} className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-indigo-500" /> {n} NaN%
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-md border p-4">
          <div className="mb-2 flex items-center justify-between text-sm font-medium">
            <span>Most covered topics</span>
            <div className="max-w-xs">
              <input placeholder="Search topic" className="w-full rounded-md border bg-background px-3 py-2 text-sm outline-none" />
            </div>
          </div>
          <div className="h-40 rounded bg-muted/40" />
        </div>
      </div>
    </div>
  )
}
