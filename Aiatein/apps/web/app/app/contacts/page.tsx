export default function ContactsPage() {
  return (
    <div className="grid min-h-[60vh] grid-cols-1 md:grid-cols-[240px_1fr] lg:grid-cols-[280px_1fr]">
      <aside className="hidden border-r bg-background md:block">
        <div className="flex h-full flex-col">
          <div className="px-4 py-3 text-sm font-semibold">Contacts</div>
          <nav className="flex-1 space-y-1 px-2">
            <a className="block rounded-md px-3 py-2 text-sm hover:bg-muted" href="#">All</a>
            <a className="block rounded-md px-3 py-2 text-sm hover:bg-muted" href="#">From Contacts Form</a>
          </nav>
          <div className="px-4 pb-4">
            <button className="w-full rounded-md bg-foreground px-3 py-2 text-sm text-background">+ New contact</button>
          </div>
        </div>
      </aside>

      <section className="flex min-h-[60vh] flex-col">
        <div className="flex flex-wrap items-center gap-2 border-b p-3 lg:p-4">
          <div className="flex items-center gap-2">
            <button className="rounded-md bg-background px-3 py-1.5 text-xs shadow-sm ring-1 ring-inset ring-muted">List</button>
            <button className="rounded-md bg-background px-3 py-1.5 text-xs text-muted-foreground ring-1 ring-inset ring-muted">Kanban</button>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <div className="w-60 max-w-full">
              <input placeholder="Search" className="w-full rounded-md border bg-background px-3 py-2 text-sm outline-none" />
            </div>
            <button className="rounded-md bg-background px-2 py-2 text-sm shadow-sm ring-1 ring-inset ring-muted">⋮</button>
          </div>
        </div>
        <div className="overflow-auto">
          <div className="min-w-[720px]">
            <div className="grid grid-cols-4 gap-4 border-b p-3 text-xs text-muted-foreground sm:grid-cols-5">
              <div className="col-span-1">Name</div>
              <div className="col-span-1">Email</div>
              <div className="col-span-1">Phone</div>
              <div className="col-span-1">Date</div>
              <div className="hidden sm:block">Source</div>
            </div>
            <div className="p-10 text-center text-sm text-muted-foreground">No Record found</div>
          </div>
        </div>
      </section>
    </div>
  )
}
