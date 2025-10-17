"use client"

import { useState } from "react"

type AISection = "kb" | "chat" | "voice" | "integrations"

export default function AIPage() {
  const [section, setSection] = useState<AISection>("kb")
  const [showStorage, setShowStorage] = useState(false)
  const [showKBPicker, setShowKBPicker] = useState(false)
  const [kbName, setKbName] = useState("Default Knowledge Base")

  return (
    <div className="grid min-h-screen grid-cols-1 md:grid-cols-[200px_1fr] lg:grid-cols-[240px_1fr]">
      <aside className="hidden border-r bg-background md:block">
        <div className="flex h-full flex-col">
          <div className="px-4 py-3 text-sm font-semibold">AI</div>
          <nav className="flex-1 space-y-1 px-2">
            <button
              onClick={() => { setSection("kb"); setShowKBPicker(true) }}
              className={`block w-full rounded-md px-3 py-2 text-left text-sm hover:bg-muted ${section === "kb" ? "bg-muted" : ""}`}
            >
              Knowledge Base
            </button>

            <div className="px-2 pt-4 pb-1 text-xs font-medium text-muted-foreground">AI Behavior</div>
            <button onClick={() => setSection("chat")} className={`block w-full rounded-md px-3 py-2 text-left text-sm hover:bg-muted ${section === "chat" ? "bg-muted" : ""}`}>
              Chat Agent
            </button>
            <button onClick={() => setSection("voice")} className={`block w-full rounded-md px-3 py-2 text-left text-sm hover:bg-muted ${section === "voice" ? "bg-muted" : ""}`}>
              Voice Agent
            </button>

            <div className="px-2 pt-4 pb-1 text-xs font-medium text-muted-foreground">Integrations</div>
            <button onClick={() => setSection("integrations")} className={`block w-full rounded-md px-3 py-2 text-left text-sm hover:bg-muted ${section === "integrations" ? "bg-muted" : ""}`}>
              Apps & Webhooks
            </button>
          </nav>
          <div className="px-4 pb-4 text-xs text-muted-foreground">
            <button onClick={() => setShowStorage(true)} className="text-left hover:underline">View all occupied space</button>
            <div className="mt-2 h-1 w-full rounded bg-muted">
              <div className="h-1 w-2/5 rounded bg-indigo-500" />
            </div>
          </div>
        </div>
      </aside>

      <section className="flex min-h-[60vh] flex-col">
        {section === "kb" && (
          <KBSection kbName={kbName} onOpenPicker={() => setShowKBPicker(true)} />
        )}
        {section === "chat" && <ChatSection />}
        {section === "voice" && <VoiceSection />}
        {section === "integrations" && <IntegrationsSection />}
      </section>

      {showStorage && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4">
          <div className="w-full max-w-lg rounded-md bg-background p-4 shadow-lg">
            <div className="mb-3 flex items-center justify-between">
              <div className="text-sm font-semibold">Storage space</div>
              <button onClick={() => setShowStorage(false)} className="rounded p-1 text-sm hover:bg-muted">✕</button>
            </div>
            <div className="space-y-4 text-sm">
              {[
                { label: "FAQ", used: 0, total: "4,000 FAQ" },
                { label: "Website", used: 0, total: "1,000 URLs" },
                { label: "File", used: 0, total: "30 MB" },
              ].map((row) => (
                <div key={row.label}>
                  <div className="mb-1 flex items-center gap-2">
                    <span className="inline-block size-1.5 rounded-full bg-indigo-500" />
                    <span>{row.label} <span className="text-muted-foreground">{row.used}/{row.total}</span></span>
                  </div>
                  <div className="h-1.5 w-full rounded bg-muted">
                    <div className="h-1.5 w-0 rounded bg-indigo-500" />
                  </div>
                  <div className="mt-1 text-xs text-muted-foreground">Free space</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      {showKBPicker && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-md bg-background p-4 shadow-lg">
            <div className="mb-3 flex items-center justify-between">
              <div className="text-sm font-semibold">Select Knowledge Base</div>
              <button onClick={() => setShowKBPicker(false)} className="rounded p-1 text-sm hover:bg-muted">✕</button>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <input placeholder="Search Knowledge Base" className="w-full rounded-md border bg-background px-3 py-2 text-sm outline-none" />
                <button className="whitespace-nowrap rounded-md bg-foreground px-3 py-2 text-sm text-background">+ New Knowledge Base</button>
              </div>
              <div className="divide-y rounded-md border">
                {["Default Knowledge Base", "Marketing KB", "Support KB"].map((name) => (
                  <button
                    key={name}
                    onClick={() => { setKbName(name); setShowKBPicker(false) }}
                    className={`flex w-full items-start justify-between px-3 py-3 text-left text-sm hover:bg-muted ${kbName === name ? "bg-muted" : ""}`}
                  >
                    <div>
                      <div className="font-medium">{name}</div>
                      <div className="text-xs text-muted-foreground">{name === "Default Knowledge Base" ? "Default knowledge base" : "Custom knowledge base"}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function KBSection({ kbName, onOpenPicker }: { kbName: string; onOpenPicker: () => void }) {
  const [kbTab, setKbTab] = useState<"faq" | "website" | "file">("faq")
  return (
    <>
      <div className="flex items-center justify-between border-b p-3 lg:p-4">
        <button onClick={onOpenPicker} className="text-left text-sm font-semibold hover:underline">{kbName} ▾</button>
        <div className="flex items-center gap-2">
          <button className="rounded-md bg-background px-3 py-2 text-sm shadow-sm ring-1 ring-inset ring-muted hover:bg-muted">Import CSV</button>
          <button className="rounded-md bg-foreground px-3 py-2 text-sm text-background">+ Add FAQ</button>
        </div>
      </div>
      <div className="flex items-center gap-6 border-b px-3 pt-3 lg:px-4">
        <button onClick={() => setKbTab("faq")} className={`px-2 pb-2 text-sm ${kbTab === "faq" ? "border-b-2 border-foreground font-medium" : "text-muted-foreground hover:text-foreground"}`}>FAQ</button>
        <button onClick={() => setKbTab("website")} className={`px-2 pb-2 text-sm ${kbTab === "website" ? "border-b-2 border-foreground font-medium" : "text-muted-foreground hover:text-foreground"}`}>Website</button>
        <button onClick={() => setKbTab("file")} className={`px-2 pb-2 text-sm ${kbTab === "file" ? "border-b-2 border-foreground font-medium" : "text-muted-foreground hover:text-foreground"}`}>File</button>
      </div>

      {kbTab === "faq" && (
        <div className="p-4">
          <div className="max-w-md">
            <input placeholder="Find FAQ" className="w-full rounded-md border bg-background px-3 py-2 text-sm outline-none" />
          </div>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="rounded-md border p-4">
                <div className="text-sm font-medium">Question {i + 1}</div>
                <div className="mt-1 text-xs text-muted-foreground">Short answer preview goes here.</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {kbTab === "website" && (
        <div className="p-4">
          <div className="rounded-md border p-4">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
              <input placeholder="Search for a domain" className="w-full rounded-md border bg-background px-3 py-2 text-sm outline-none" />
              <div className="flex-1" />
            </div>
            <div className="mt-4 flex flex-col gap-3 lg:flex-row">
              <input placeholder="Enter a link (e.g., https://www.example.com)" className="w-full rounded-md border bg-background px-3 py-2 text-sm outline-none" />
              <button className="whitespace-nowrap rounded-md bg-foreground px-3 py-2 text-sm text-background">+ Add website</button>
            </div>
          </div>
          <div className="mt-4 overflow-hidden rounded-md border">
            <div className="grid grid-cols-3 bg-muted/40 p-3 text-xs font-medium text-muted-foreground">
              <div>Domain</div>
              <div>N. pages</div>
              <div>Last refresh</div>
            </div>
            <div className="p-6 text-center text-sm text-muted-foreground">No Record found</div>
          </div>
        </div>
      )}

      {kbTab === "file" && (
        <div className="p-4">
          <div className="rounded-md border p-4">
            <div className="rounded-md border border-dashed p-6 text-center text-sm text-muted-foreground">
              Upload or drag your file here — we accept .pdf .docx .csv .tsv .xlsx up to 30MB
            </div>
            <div className="mt-4 rounded-md border p-6 text-center text-sm text-muted-foreground">No files found</div>
          </div>
        </div>
      )}
    </>
  )
}

function ChatSection() {
  const [chatTab, setChatTab] = useState<"general" | "human">("general")
  return (
    <div className="p-4">
      <div className="mb-2 text-sm font-semibold">Chat Agent Behavior</div>
      <div className="mb-4 flex items-center gap-6 border-b px-1">
        <button onClick={() => setChatTab("general")} className={`px-2 pb-2 text-sm ${chatTab === "general" ? "border-b-2 border-foreground font-medium" : "text-muted-foreground hover:text-foreground"}`}>General</button>
        <button onClick={() => setChatTab("human")} className={`px-2 pb-2 text-sm ${chatTab === "human" ? "border-b-2 border-foreground font-medium" : "text-muted-foreground hover:text-foreground"}`}>Human Operator</button>
      </div>

      {chatTab === "general" && (
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-md border p-4">
            <div className="mb-2 text-sm font-medium">What would you like to improve?</div>
            <input placeholder='Example: "Answer in a more synthetic way"' className="w-full rounded-md border bg-background px-3 py-2 text-sm outline-none" />
            <div className="mt-3 flex justify-end">
              <button className="rounded-md bg-foreground px-3 py-2 text-sm text-background">Apply and edit</button>
            </div>
          </div>
          <div className="rounded-md border p-4">
            <div className="mb-2 text-sm font-medium">Advanced</div>
            <button className="rounded-md bg-background px-3 py-2 text-sm shadow-sm ring-1 ring-inset ring-muted hover:bg-muted">Restore previous version</button>
          </div>
        </div>
      )}

      {chatTab === "human" && (
        <div className="space-y-4">
          <div className="rounded-md border p-4">
            <div className="mb-2 text-sm font-medium">Escalation to human operator</div>
            <div className="mb-2 flex items-center gap-2 text-sm"><span className="inline-block size-3 rounded-full bg-green-500" /> Enable escalation</div>
            <input placeholder="In which cases should AI escalate?" className="w-full rounded-md border bg-background px-3 py-2 text-sm outline-none" />
            <div className="mt-3 flex items-center gap-2">
              <button className="rounded-md bg-background px-3 py-2 text-sm shadow-sm ring-1 ring-inset ring-muted hover:bg-muted">+ Add</button>
              <label className="ml-auto flex items-center gap-2 text-xs"><input type="checkbox" /> Allow escalation to single operator</label>
            </div>
          </div>
          <div className="rounded-md border p-4">
            <div className="mb-2 text-sm font-medium">Schedule</div>
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" defaultChecked /> Always available, 24/7</label>
            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {['Monday','Tuesday','Wednesday','Thursday','Friday'].map((d) => (
                <div key={d} className="rounded-md border p-2 text-xs">
                  <div className="mb-1 font-medium">{d}</div>
                  <div className="flex gap-2">
                    <input placeholder="from" className="w-full rounded-md border bg-background px-2 py-1 outline-none" />
                    <input placeholder="to" className="w-full rounded-md border bg-background px-2 py-1 outline-none" />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-3 flex justify-end">
              <button className="rounded-md bg-foreground px-3 py-2 text-sm text-background">Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function VoiceSection() {
  const [voiceTab, setVoiceTab] = useState<"general" | "human">("general")
  return (
    <div className="p-4">
      <div className="mb-2 text-sm font-semibold">Voice Agent Behavior</div>
      <div className="mb-4 flex items-center gap-6 border-b px-1">
        <button onClick={() => setVoiceTab("general")} className={`px-2 pb-2 text-sm ${voiceTab === "general" ? "border-b-2 border-foreground font-medium" : "text-muted-foreground hover:text-foreground"}`}>General</button>
        <button onClick={() => setVoiceTab("human")} className={`px-2 pb-2 text-sm ${voiceTab === "human" ? "border-b-2 border-foreground font-medium" : "text-muted-foreground hover:text-foreground"}`}>Human Operator</button>
      </div>

      {voiceTab === "general" && (
        <div className="space-y-4">
          <div className="rounded-md border p-4">
            <div className="mb-2 text-sm font-medium">What would you like to improve?</div>
            <input placeholder='Example: "Answer in a more synthetic way"' className="w-full rounded-md border bg-background px-3 py-2 text-sm outline-none" />
            <div className="mt-3 flex justify-end">
              <button className="rounded-md bg-foreground px-3 py-2 text-sm text-background">Apply and edit</button>
            </div>
          </div>
          <div className="rounded-md border p-4">
            <div className="mb-2 text-sm font-medium">Advanced</div>
            <button className="rounded-md bg-background px-3 py-2 text-sm shadow-sm ring-1 ring-inset ring-muted hover:bg-muted">Restore previous version</button>
          </div>
        </div>
      )}

      {voiceTab === "human" && (
        <div className="space-y-4">
          <div className="rounded-md border p-4">
            <div className="flex items-center justify-between">
              <div className="text-sm font-medium">Escalation to human operator</div>
              <label className="flex items-center gap-2 text-xs text-muted-foreground">
                <input type="checkbox" /> Enable escalation
              </label>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function IntegrationsSection() {
  return (
    <div className="p-4">
      <div className="mb-3 flex items-center justify-between">
        <div className="text-sm font-semibold">Integrations</div>
        <button className="rounded-md bg-foreground px-3 py-2 text-sm text-background">+ New Integration</button>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {["confirm_appointment", "Shopify", "Slack", "WhatsApp"].map((name) => (
          <div key={name} className="rounded-md border p-4">
            <div className="mb-2 flex items-center justify-between">
              <div className="text-sm font-medium">{name}</div>
              <label className="flex items-center gap-2 text-xs text-muted-foreground"><input type="checkbox" /> enable</label>
            </div>
            <div className="flex items-center gap-2">
              <button className="rounded-md bg-background px-3 py-1.5 text-xs shadow-sm ring-1 ring-inset ring-muted hover:bg-muted">Edit</button>
              <button className="rounded-md bg-background px-2 py-1.5 text-xs shadow-sm ring-1 ring-inset ring-muted hover:bg-muted">⚙️</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
