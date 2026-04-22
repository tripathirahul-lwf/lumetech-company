 "use client";

import Image from "next/image";
import Link from "next/link";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

import { navItems, services, site } from "@/lib/data";

export function Footer() {
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme } = useTheme();
  const logoSrc = mounted && resolvedTheme === "dark" ? "/images/logo-dark.webp" : "/images/logo.webp";

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <footer className="border-t bg-card/40">
      <div className="container grid gap-10 py-12 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <div className="mb-4 flex items-center gap-2">
            <Link href="/" aria-label={`${site.name} home`} className="inline-flex h-14 items-center">
              <Image
                src={logoSrc}
                alt="Lumetech Technologies"
                width={180}
                height={79}
                className="h-12 w-auto object-contain object-left"
              />
            </Link>
          </div>
          <p className="max-w-md text-sm leading-7 text-muted-foreground">{site.description}</p>
          <p className="mt-5 text-sm text-muted-foreground">
            {site.location} &middot; {site.email}
          </p>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold">Company</h3>
          <div className="grid gap-3 text-sm text-muted-foreground">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-primary">
                {item.label}
              </Link>
            ))}
            <Link href="/admin" className="hover:text-primary">
              Admin
            </Link>
          </div>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold">Services</h3>
          <div className="grid gap-3 text-sm text-muted-foreground">
            {services.map((service) => (
              <Link key={service.slug} href={`/services/${service.slug}`} className="hover:text-primary">
                {service.title}
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t py-5">
        <div className="container flex flex-col gap-2 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>Copyright &copy; 2026 Lumetech Technologies. All rights reserved.</p>
          <p>Built for speed, SEO, and serious product growth.</p>
        </div>
      </div>
    </footer>
  );
}
