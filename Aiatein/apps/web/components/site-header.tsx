"use client"

import Link from "next/link"
import { Button } from "@workspace/ui/components/button"
import { useEffect, useRef, useState } from "react"

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [solutionsOpen, setSolutionsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement | null>(null)

  const solutions = [
    { href: "/solutions/ecommerce", title: "Ecommerce", icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
    ) },
    { href: "/solutions/hotel", title: "Hotel", icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4"><path d="M3 22V8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14"/><path d="M7 22V4"/><path d="M17 22V4"/><path d="M7 8h10"/></svg>
    ) },
    { href: "/solutions/ai-sales", title: "AI Sales", icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4"><path d="M3 3h18v4H3z"/><path d="M8 21V7"/><path d="M12 21V7"/><path d="M16 21V7"/></svg>
    ) },
    { href: "/solutions/customer-care", title: "Customer Care", icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
    ) },
  ] as const

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (!dropdownRef.current) return
      if (!dropdownRef.current.contains(e.target as Node)) {
        setSolutionsOpen(false)
      }
    }
    document.addEventListener("mousedown", onDocClick)
    return () => document.removeEventListener("mousedown", onDocClick)
  }, [])
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="select-none font-extrabold tracking-tight text-black text-lg sm:text-xl md:text-2xl">AiStein.com</span>
        </Link>
        <nav className="hidden gap-6 text-sm md:flex">
          <div className="relative" ref={dropdownRef}>
            <button
              className="inline-flex items-center gap-1 text-black hover:opacity-80"
              onClick={() => setSolutionsOpen((v) => !v)}
              aria-expanded={solutionsOpen}
            >
              <span>Solutions</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`size-4 transition-transform ${solutionsOpen ? "rotate-180" : "rotate-0"}`}><path d="m6 9 6 6 6-6"/></svg>
            </button>
            {solutionsOpen && (
              <div className="absolute left-0 top-full mt-2 w-56 rounded-xl border bg-background p-2 shadow-md">
                {solutions.map((s) => (
                  <Link
                    key={s.href}
                    href={s.href}
                    className="flex items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-muted"
                    onClick={() => setSolutionsOpen(false)}
                  >
                    <span className="text-indigo-600">{s.icon}</span>
                    <span>{s.title}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>
          <Link href="#team" className="text-black hover:opacity-80">Team</Link>
          <Link href="#blog" className="text-black hover:opacity-80">Blog</Link>
          <Link href="#pricing" className="text-black hover:opacity-80">Prices</Link>
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <Button asChild variant="outline" className="hidden rounded-full border-neutral-300 px-5 text-black hover:bg-neutral-100 md:inline-flex">
            <Link href="/login">Log in</Link>
          </Button>
          <Button asChild className="rounded-full bg-indigo-500 px-5 hover:bg-indigo-600">
            <Link href="#book" className="inline-flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.66 12.66 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.66 12.66 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              Book a call
            </Link>
          </Button>
        </div>
        <button
          className="inline-flex items-center justify-center rounded-md p-2 hover:bg-muted md:hidden"
          aria-label="Open menu"
          onClick={() => setOpen((v) => !v)}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-5"><line x1="3" x2="21" y1="6" y2="6"/><line x1="3" x2="21" y1="12" y2="12"/><line x1="3" x2="21" y1="18" y2="18"/></svg>
        </button>
      </div>
      {open && (
        <div className="border-t bg-background md:hidden">
          <div className="container mx-auto grid gap-2 px-4 py-3 text-sm">
            <button
              className="flex w-full items-center justify-between rounded-md py-1 text-left text-black"
              onClick={() => setSolutionsOpen((v) => !v)}
            >
              <span>Solutions</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`size-4 transition-transform ${solutionsOpen ? "rotate-180" : "rotate-0"}`}><path d="m6 9 6 6 6-6"/></svg>
            </button>
            {solutionsOpen && (
              <div className="ml-2 grid gap-1">
                {solutions.map((s) => (
                  <Link key={s.href} href={s.href} className="flex items-center gap-2 rounded-md px-2 py-2 hover:bg-muted" onClick={() => setOpen(false)}>
                    <span className="text-indigo-600">{s.icon}</span>
                    <span>{s.title}</span>
                  </Link>
                ))}
              </div>
            )}
            <Link href="#team" className="py-1 text-black">Team</Link>
            <Link href="#blog" className="py-1 text-black">Blog</Link>
            <Link href="#pricing" className="py-1 text-black">Prices</Link>
            <div className="mt-2 grid grid-cols-1 gap-2">
              <Link href="/login" className="rounded-full border px-4 py-2 text-center font-medium text-black hover:bg-muted">Log in</Link>
              <Link href="#book" className="rounded-full bg-indigo-500 px-4 py-2 text-center font-medium text-white hover:bg-indigo-600 inline-flex items-center justify-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.66 12.66 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.66 12.66 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                Book a call
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
