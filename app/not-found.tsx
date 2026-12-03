import Link from "next/link"
import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import { ArrowLink } from "@/components/arrow-link"

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
}

export default function NotFound() {
  return (
    <html lang="en">
      <body>
        <main className="flex min-h-screen items-center bg-background px-5 py-24 text-foreground">
          <div className="mx-auto w-full max-w-xl">
            <p className="numeral text-8xl text-brand-text">404</p>
            <h1 className="display mt-6 text-5xl sm:text-6xl">
              That page isn&apos;t here.
            </h1>
            <p className="mt-6 text-lg text-muted-foreground">
              The link may be out of date. Our work, services and contact details
              are all a click away.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Button asChild size="lg">
                <Link href="/">Back to home</Link>
              </Button>
              <ArrowLink href="/work">See our work</ArrowLink>
            </div>
          </div>
        </main>
      </body>
    </html>
  )
}
