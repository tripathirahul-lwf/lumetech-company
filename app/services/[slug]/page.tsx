import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import { ContactForm } from "@/components/contact-form";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { services } from "@/lib/data";
import { absoluteUrl } from "@/lib/utils";

type ServicePageProps = {
  params: { slug: string };
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export function generateMetadata({ params }: ServicePageProps): Metadata {
  const service = services.find((item) => item.slug === params.slug);

  if (!service) {
    return {};
  }

  return {
    title: service.title,
    description: service.description,
    keywords: service.keywords,
    alternates: {
      canonical: absoluteUrl(`/services/${service.slug}`)
    },
    openGraph: {
      title: `${service.title} by Lumetech Technologies`,
      description: service.description,
      url: absoluteUrl(`/services/${service.slug}`)
    }
  };
}

export default function ServiceDetailPage({ params }: ServicePageProps) {
  const service = services.find((item) => item.slug === params.slug);

  if (!service) {
    notFound();
  }

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    provider: {
      "@type": "Organization",
      name: "Lumetech Technologies"
    },
    areaServed: "Worldwide",
    serviceType: service.title
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <section className="bg-mesh-light py-20">
        <div className="container grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              {service.eyebrow}
            </p>
            <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
              {service.title} for teams that need measurable business growth.
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">{service.description}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href="/contact">
                  Book Free Consultation <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link href="/blog">Read SEO insights</Link>
              </Button>
            </div>
          </div>
          <ContactForm service={service.title} />
        </div>
      </section>

      <section className="py-20">
        <div className="container grid gap-8 lg:grid-cols-[0.75fr_1.25fr]">
          <Card className="glass h-fit">
            <CardHeader>
              <CardTitle>What you get</CardTitle>
              <div className="grid gap-3 pt-3">
                {service.outcomes.map((outcome) => (
                  <p key={outcome} className="flex items-center gap-3 text-sm text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    {outcome}
                  </p>
                ))}
              </div>
            </CardHeader>
          </Card>
          <div className="prose-agency">
            <h2>SEO-focused {service.title.toLowerCase()} with senior execution</h2>
            <p>{service.content}</p>
            <h2>Built for speed, trust, and conversion</h2>
            <p>
              Every engagement includes responsive design, performance-minded implementation,
              clean URL structures, metadata, accessibility basics, analytics readiness, and a
              practical launch plan. The result is a digital product that looks premium and gives
              your team a stronger sales asset.
            </p>
            <h3>Keywords we can target</h3>
            <ul>
              {service.keywords.map((keyword) => (
                <li key={keyword}>{keyword}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
