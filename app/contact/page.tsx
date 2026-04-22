import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

import { ContactForm } from "@/components/contact-form";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book a free consultation with Lumetech for web development, mobile app development, SaaS development, and UI/UX design."
};

export default function ContactPage() {
  return (
    <section className="bg-mesh-light py-20">
      <div className="container grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-primary">Contact</p>
          <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
            Tell us what you want to build. We will map the fastest credible path.
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Share your goals, timeline, and blockers. We will reply with next steps for your
            website, mobile app, SaaS platform, or product redesign.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              [Mail, "Email", site.email],
              [Phone, "Phone", site.phone],
              [MapPin, "Location", site.location],
              [Clock, "Response", "Within 1 business day"]
            ].map(([Icon, label, value]) => (
              <Card key={String(label)} className="glass">
                <CardHeader>
                  <Icon className="h-5 w-5 text-primary" />
                  <CardTitle className="text-base">{String(label)}</CardTitle>
                  <CardDescription>{String(value)}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
