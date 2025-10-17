import Link from "next/link"
import { Input } from "@workspace/ui/components/input"
import { Button } from "@workspace/ui/components/button"

export default function RegisterPage() {
  return (
    <div className="mx-auto flex min-h-svh w-full max-w-md items-center justify-center px-4">
      <div className="w-full rounded-xl border bg-background p-6 shadow-sm">
        <div className="mb-6 space-y-1 text-center">
          <h1 className="text-2xl font-semibold tracking-tight">Create your account</h1>
          <p className="text-sm text-muted-foreground">Get started with your AI assistant</p>
        </div>
        <form className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-medium">Full name</label>
            <Input id="name" type="text" placeholder="Jane Doe" required />
          </div>
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium">Email</label>
            <Input id="email" type="email" placeholder="you@example.com" required />
          </div>
          <div className="space-y-2">
            <label htmlFor="password" className="text-sm font-medium">Password</label>
            <Input id="password" type="password" placeholder="••••••••" required />
          </div>
          <Button className="w-full bg-indigo-600 hover:bg-indigo-700" type="submit">Create account</Button>
        </form>
        <div className="mt-4 text-center text-sm text-muted-foreground">
          Already have an account? <Link href="/login" className="text-indigo-600 hover:underline">Log in</Link>
        </div>
        <p className="mt-3 text-center text-xs text-muted-foreground">
          By continuing, you agree to AiStein’s <Link href="#" className="underline hover:text-foreground">terms &amp; conditions</Link> and <Link href="#" className="underline hover:text-foreground">privacy policy</Link>.
        </p>
      </div>
    </div>
  )
}
