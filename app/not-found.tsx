import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="container flex min-h-[60vh] flex-col items-center justify-center text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">404</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight">This page is not available.</h1>
      <p className="mt-4 max-w-md text-muted-foreground">
        The page may have moved, or the URL may be incorrect.
      </p>
      <Button asChild className="mt-6">
        <Link href="/">Go home</Link>
      </Button>
    </section>
  );
}
