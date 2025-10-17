"use client"

import Link from "next/link"

export function CallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t bg-neutral-950 text-neutral-100">
      <div className="container mx-auto px-4">
        <div className="flex h-14 items-center justify-center">
          <div className="flex items-center gap-3">
            <p className="text-sm md:text-base">Call our AI Call Center now</p>
            <Link
              href="tel:07731888106"
              className="inline-flex items-center gap-2 rounded-full bg-indigo-500 px-4 py-2 text-sm font-medium text-white shadow transition-colors hover:bg-indigo-600"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.66 12.66 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.66 12.66 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <span className="font-semibold">0773 1888106</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
