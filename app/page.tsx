import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Blocks,
  BookOpen,
  BrainCircuit,
  CheckCircle2,
  Code2,
  Database,
  LayoutGrid,
  Layers3,
  Smartphone,
  Sparkles
} from "lucide-react";

import { AnimatedSection } from "@/components/animated-section";
import { FeaturedCollaborations } from "@/components/featured-collaborations";
import { SectionHeading } from "@/components/section-heading";
import { TestimonialSlider } from "@/components/testimonial-slider";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { caseStudies, faqs, processSteps, seedBlogs, services } from "@/lib/data";
import { formatDate } from "@/lib/utils";

const icons = [Code2, Smartphone, Layers3, Sparkles, BarChart3, BrainCircuit, Database, Blocks, LayoutGrid];
const featuredBlogs = seedBlogs.slice(0, 3);
const featureReasons = [
  {
    title: "Revenue-first product strategy",
    description: "We shape scope around buyer intent, activation, and the fastest path to a useful launch.",
    Icon: BarChart3
  },
  {
    title: "Full-stack execution",
    description: "Next.js, MongoDB, APIs, admin workflows, analytics, and deployment are planned together.",
    Icon: Code2
  },
  {
    title: "Mobile-first UX",
    description: "Every journey is designed for fast decisions on mobile, tablet, and desktop screens.",
    Icon: Smartphone
  },
  {
    title: "SEO-ready architecture",
    description: "Clean URLs, metadata, structured data, and blog strategy are built into the foundation.",
    Icon: Layers3
  }
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-mesh-light py-16 sm:py-20 lg:py-24">
        <div className="absolute inset-0 bg-grid opacity-35 dark:opacity-25" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-background/60 to-transparent dark:from-[#0a1322]/20" />
        <div className="container relative grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <AnimatedSection>
            <Badge variant="outline" className="mb-5 border-primary/25 bg-primary/10 text-primary dark:border-primary/35 dark:bg-primary/15">
              SaaS, web and mobile product engineering
            </Badge>
            <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
              We build scalable SaaS and mobile apps that turn product ideas into revenue.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
              Lumetech is a conversion-focused web development company and SaaS development
              agency for founders, operators, and teams that need premium UX, clean engineering,
              and faster launches.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href="/contact">
                  Book Free Consultation <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link href="#case-studies">View Case Studies</Link>
              </Button>
            </div>
            <div className="mt-9 grid max-w-xl grid-cols-3 gap-3">
              {[
                ["10+", "weeks to MVP"],
                ["90+", "Lighthouse target"],
                ["3x", "lead lift focus"]
              ].map(([value, label]) => (
                <div key={label} className="glass rounded-lg p-4 dark:border-white/12 dark:bg-white/[0.065]">
                  <p className="text-2xl font-semibold">{value}</p>
                  <p className="mt-1 text-xs font-medium text-muted-foreground">{label}</p>
                </div>
              ))}
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.12} className="relative">
            <div className="hero-visual-frame glass relative overflow-hidden rounded-lg border-white/70 bg-white/55 p-2 dark:border-white/12 dark:bg-[#0e1a2b]/58">
              <Image
                src="/images/hero-platform.png"
                alt="Premium SaaS and mobile app interface mockups"
                width={1344}
                height={768}
                priority
                className="hero-image-polish h-auto rounded-md object-cover"
              />
              
            </div>
          </AnimatedSection>
        </div>
      </section>

      <FeaturedCollaborations />

      <section className="py-20">
        <div className="container">
          <SectionHeading
            eyebrow="Services"
            title="Everything your digital product needs to look premium, rank well, and ship cleanly."
            description="Choose one focused service or bring us in as your full-stack product team."
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => {
              const Icon = icons[index] || Code2;
              return (
                <AnimatedSection key={service.slug} delay={index * 0.05}>
                  <Link href={`/services/${service.slug}`} className="group block h-full">
                    <Card className="glass h-full transition-all group-hover:-translate-y-1 group-hover:shadow-glow">
                      <CardHeader>
                        <span className="mb-3 flex h-11 w-11 items-center justify-center rounded-md bg-primary/10 text-primary">
                          <Icon className="h-5 w-5" />
                        </span>
                        <CardTitle>{service.title}</CardTitle>
                        <CardDescription>{service.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="inline-flex items-center text-sm font-semibold text-primary">
                          Explore service <ArrowRight className="ml-2 h-4 w-4" />
                        </p>
                      </CardContent>
                    </Card>
                  </Link>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      <section className="overflow-hidden py-20">
        <div className="container">
          <AnimatedSection>
            <div className="max-md:px-1">
              <div className="max-w-3xl">
                <Badge variant="outline" className="mb-4 border-primary/25 bg-primary/10 text-primary">
                  Why teams choose Lumetech
                </Badge>
                <h2 className="bg-gradient-to-r from-slate-900 via-slate-700 to-primary bg-clip-text text-left text-3xl font-semibold tracking-tight text-transparent dark:from-white dark:via-slate-200 dark:to-primary sm:text-4xl">
                  Product teams choose us when the website, app, and backend all need to move together.
                </h2>
              </div>

              <div className="mt-8 flex flex-col-reverse items-stretch justify-center gap-6  lg:flex-row">
                <div className="glass relative flex-1 overflow-hidden rounded-lg p-2 dark:border-white/12 dark:bg-white/[0.055]">
                  <Image
                    src="/images/hero-platform.png"
                    alt="Lumetech SaaS dashboard and mobile app product showcase"
                    width={920}
                    height={520}
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="h-full min-h-[260px] w-full rounded-md object-cover"
                  />
                  <div className="pointer-events-none absolute inset-2 rounded-md bg-gradient-to-t from-black/18 via-transparent to-white/5 dark:from-[#08111f]/34 dark:via-transparent" />
                  <div className="absolute left-5 top-5 rounded-md border border-white/50 bg-white/80 px-3 py-2 text-sm font-semibold shadow-sm backdrop-blur-xl dark:border-white/15 dark:bg-[#0b1627]/72">
                    90+ performance target
                  </div>
                </div>

                <div className="glass flex-1 rounded-lg p-5 dark:border-white/12 dark:bg-[#0e1a2b]/72 sm:p-6">
                  <div className="grid h-full gap-4 sm:grid-cols-2">
                    {featureReasons.map(({ title, description, Icon }) => (
                      <div key={title} className="rounded-lg border bg-background/70 p-4 dark:border-white/10 dark:bg-white/[0.045]">
                        <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary dark:bg-primary/15">
                          <Icon className="h-5 w-5" />
                        </span>
                        <h3 className="font-semibold tracking-tight">{title}</h3>
                        <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="border-y bg-card/35 py-20">
        <div className="container">
          <div className="mb-10 grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <SectionHeading
              align="left"
              eyebrow="Growth guides"
              title="Useful reads before you hire a product team."
              description="Short, SEO-focused blog guides placed where buyers usually need clarity: choosing a partner, scoping an MVP, and planning SaaS delivery."
              className="mb-0"
            />
            <div className="flex justify-start lg:justify-end">
              <Button asChild variant="secondary">
                <Link href="/blog">
                  View all blogs <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {featuredBlogs.map((blog, index) => (
              <AnimatedSection key={blog.slug} delay={index * 0.05}>
                <Link href={`/blog/${blog.slug}`} className="group block h-full">
                  <Card className="glass h-full transition-all group-hover:-translate-y-1 group-hover:shadow-glow dark:border-white/12 dark:bg-white/[0.055]">
                    <CardHeader>
                      <span className="mb-3 flex h-11 w-11 items-center justify-center rounded-md bg-primary/10 text-primary dark:bg-primary/15">
                        <BookOpen className="h-5 w-5" />
                      </span>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-muted-foreground">
                        <span>{formatDate(blog.publishedAt)}</span>
                        <span className="h-1 w-1 rounded-full bg-primary/60" />
                        <span>{blog.tags[0]}</span>
                      </div>
                      <CardTitle className="pt-1">{blog.title}</CardTitle>
                      <CardDescription>{blog.excerpt}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="inline-flex items-center text-sm font-semibold text-primary">
                        Read guide <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section id="case-studies" className="bg-card/35 py-20">
        <div className="container">
          <SectionHeading
            eyebrow="Case studies"
            title="Launch work that looks beautiful in demos and holds up in production."
            description="Representative outcomes from SaaS, web application, and mobile app development projects."
          />
          <div className="grid gap-5 lg:grid-cols-3">
            {caseStudies.map((study, index) => (
              <AnimatedSection key={study.title} delay={index * 0.06}>
                <Card className="glass h-full">
                  <CardHeader>
                    <Badge variant="outline" className="w-fit">{study.category}</Badge>
                    <CardTitle className="pt-2">{study.title}</CardTitle>
                    <p className="text-3xl font-semibold text-primary">{study.result}</p>
                  </CardHeader>
                  <CardContent>
                    <p className="leading-7 text-muted-foreground">{study.description}</p>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <AnimatedSection>
            <SectionHeading
              align="left"
              eyebrow="Process"
              title="A calm sprint system for serious product momentum."
              description="You get a senior product partner, visible progress, and launch assets that do not collapse under real traffic."
            />
            <div className="grid gap-3">
              {["SEO structure", "Analytics events", "Responsive QA", "Deployment readiness"].map((item) => (
                <div key={item} className="flex items-center gap-3 text-sm font-medium">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                  {item}
                </div>
              ))}
            </div>
          </AnimatedSection>
          <div className="grid gap-4 md:grid-cols-2">
            {processSteps.map((step, index) => (
              <AnimatedSection key={step.step} delay={index * 0.05}>
                <Card className="glass h-full">
                  <CardHeader>
                    <span className="text-sm font-semibold text-primary">{step.step}</span>
                    <CardTitle>{step.title}</CardTitle>
                    <CardDescription>{step.description}</CardDescription>
                  </CardHeader>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-card/35 py-20">
        <div className="container">
          <SectionHeading
            eyebrow="Client love"
            title="Real teams. Real launches. Five-star product delivery."
            description="A premium website is only useful when it helps the business move. These teams came to Lumetech for sharper UX, cleaner systems, and measurable momentum."
          />
          <AnimatedSection>
            <TestimonialSlider />
          </AnimatedSection>
        </div>
      </section>

      <section className="py-20">
        <div className="container grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <AnimatedSection>
            <SectionHeading
              align="left"
              eyebrow="FAQ"
              title="Questions buyers ask before choosing a development partner."
              description="Clear answers for teams comparing a web development company, mobile app development partner, or SaaS development agency."
            />
            <div className="glass rounded-lg p-5">
              <div className="flex items-center gap-3">
                <BarChart3 className="h-5 w-5 text-primary" />
                <p className="font-semibold">SEO-first content architecture</p>
              </div>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                Service pages, blogs, structured data, sitemap, metadata, and internal links are built into the site foundation.
              </p>
            </div>
          </AnimatedSection>
          <Accordion type="single" collapsible defaultValue="item-0">
            {faqs.map((faq, index) => (
              <AccordionItem key={faq.question} value={`item-${index}`}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="pb-20">
        <div className="container">
          <AnimatedSection className="overflow-hidden rounded-lg bg-orange-gradient p-8 text-white shadow-glow sm:p-10 lg:p-12">
            <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
                  Ready to turn your product idea into a premium digital experience?
                </h2>
                <p className="mt-4 max-w-2xl leading-7 text-white/86">
                  Book a free consultation and get a practical roadmap for your website, mobile app, or SaaS platform.
                </p>
              </div>
              <Button asChild variant="secondary" size="lg" className="bg-white text-foreground hover:bg-white/90">
                <Link href="/contact">Start the conversation</Link>
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
