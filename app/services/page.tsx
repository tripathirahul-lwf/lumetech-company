import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import { AnimatedSection } from "@/components/animated-section";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { services } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Lumetech services: web development company, mobile app development, SaaS development agency, and UI/UX design."
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-mesh-light py-20">
        <div className="container max-w-4xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-primary">Services</p>
          <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
            Product strategy, design, and full-stack engineering under one roof.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
            Hire Lumetech for a focused website, mobile app, SaaS MVP, or end-to-end product build.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container">
          <SectionHeading
            eyebrow="Capabilities"
            title="Services that connect brand, code, and conversion."
          />
          <div className="grid gap-5 md:grid-cols-2">
            {services.map((service, index) => (
              <AnimatedSection key={service.slug} delay={index * 0.05}>
                <Card className="glass h-full">
                  <CardHeader>
                    <p className="text-sm font-semibold text-primary">{service.eyebrow}</p>
                    <CardTitle>{service.title}</CardTitle>
                    <CardDescription>{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-6 grid gap-2">
                      {service.outcomes.map((outcome) => (
                        <p key={outcome} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <CheckCircle2 className="h-4 w-4 text-primary" />
                          {outcome}
                        </p>
                      ))}
                    </div>
                    <Button asChild variant="secondary">
                      <Link href={`/services/${service.slug}`}>
                        Read more <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
