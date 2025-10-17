export default function CampaignsPage() {
  return (
    <div className="p-4">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-xl font-semibold">Campaigns</h1>
        <button className="rounded-md bg-foreground px-3 py-2 text-sm text-background">+ New campaign</button>
      </div>

      <div className="rounded-md border">
        <div className="grid grid-cols-2 gap-4 border-b p-3 text-xs text-muted-foreground sm:grid-cols-4 lg:grid-cols-5">
          <div>Name</div>
          <div>Contact List</div>
          <div className="hidden sm:block">Start date</div>
          <div className="hidden lg:block">Status</div>
          <div className="hidden lg:block">Followups</div>
        </div>
        <div className="p-8 text-center text-sm text-muted-foreground">No record found</div>
      </div>
    </div>
  )
}
