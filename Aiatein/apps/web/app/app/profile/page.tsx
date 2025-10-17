"use client"

import { useState } from "react"

type Tab = "account" | "billing" | "security"

export default function ProfilePage() {
  const [tab, setTab] = useState<Tab>("account")

  return (
    <div className="p-4">
      {/* Top Tabs */}
      <div className="mb-4 flex flex-wrap items-center gap-6 border-b px-1">
        <button onClick={() => setTab("account")} className={`px-2 pb-2 text-sm ${tab === "account" ? "border-b-2 border-foreground font-medium" : "text-muted-foreground hover:text-foreground"}`}>Account</button>
        <button onClick={() => setTab("billing")} className={`px-2 pb-2 text-sm ${tab === "billing" ? "border-b-2 border-foreground font-medium" : "text-muted-foreground hover:text-foreground"}`}>Billing</button>
        <button onClick={() => setTab("security")} className={`px-2 pb-2 text-sm ${tab === "security" ? "border-b-2 border-foreground font-medium" : "text-muted-foreground hover:text-foreground"}`}>Security & Privacy</button>
      </div>

      {tab === "account" && <AccountTab />}
      {tab === "billing" && <BillingTab />}
      {tab === "security" && <SecurityTab />}
    </div>
  )
}

function Field({ label, placeholder }: { label: string; placeholder?: string }) {
  return (
    <label className="block text-sm">
      <div className="mb-1 text-muted-foreground">{label}</div>
      <input className="w-full rounded-md border bg-background px-3 py-2 text-sm outline-none" placeholder={placeholder || label} />
    </label>
  )
}

function AccountTab() {
  return (
    <div className="space-y-6">
      {/* Personal information */}
      <div className="rounded-md border p-4">
        <div className="mb-3 text-sm font-semibold">Personal information</div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Field label="Name" />
          <Field label="Surname" />
          <Field label="Email" placeholder="you@example.com" />
          <div className="grid grid-cols-3 gap-2">
            <Field label="Country" />
            <Field label="Phone" />
            <div />
          </div>
        </div>
      </div>

      {/* Company information */}
      <div className="rounded-md border p-4">
        <div className="mb-3 text-sm font-semibold">Company information</div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Field label="Company name" />
          <Field label="Role" />
          <Field label="Select a business" />
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <button className="rounded-md bg-background px-3 py-2 text-sm shadow-sm ring-1 ring-inset ring-muted">Logout</button>
          <button className="rounded-md bg-red-600 px-3 py-2 text-sm text-white">Delete account</button>
          <div className="ml-auto" />
          <button className="rounded-md bg-foreground px-3 py-2 text-sm text-background">Save</button>
        </div>
      </div>
    </div>
  )
}

function BillingTab() {
  return (
    <div className="space-y-6">
      <div className="rounded-md border p-4">
        <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button className="rounded-md bg-background px-3 py-2 text-sm shadow-sm ring-1 ring-inset ring-muted">Edit payment method</button>
          <button className="rounded-md bg-red-100 px-3 py-2 text-sm text-red-700">Cancel your subscription</button>
        </div>
        <div className="mb-3 flex items-center gap-4 text-sm">
          <label className="flex items-center gap-2"><input type="radio" defaultChecked /> Company</label>
          <label className="flex items-center gap-2"><input type="radio" /> Private</label>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Field label="Company name" />
          <Field label="P.IVA" />
          <Field label="SDI" />
          <Field label="PEC" />
          <Field label="City" />
          <Field label="Province" />
          <Field label="Address" />
          <Field label="Zip code" />
          <Field label="Country" />
        </div>
        <div className="mt-4 flex justify-end">
          <button className="rounded-md bg-foreground px-3 py-2 text-sm text-background">Save</button>
        </div>
      </div>
    </div>
  )
}

function SecurityTab() {
  return (
    <div className="space-y-6">
      <div className="rounded-md border p-4">
        <div className="mb-3 text-sm font-semibold">Set new password</div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Field label="New password" />
          <Field label="Repeat new password" />
        </div>
        <div className="mt-4 flex justify-end">
          <button className="rounded-md bg-foreground px-3 py-2 text-sm text-background">Save</button>
        </div>
        <hr className="my-6" />
        <div className="space-y-2 text-xs text-muted-foreground">
          <div className="font-medium text-foreground">Legal terms</div>
          <div>© Copyright 2025</div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:underline">Terms and Conditions</a>
            <a href="#" className="hover:underline">Privacy policy</a>
          </div>
        </div>
      </div>
    </div>
  )
}
