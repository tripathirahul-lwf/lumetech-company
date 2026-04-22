import type { Metadata } from "next";
import { Target, Telescope, Users } from "lucide-react";

import { AnimatedSection } from "@/components/animated-section";
import { SectionHeading } from "@/components/section-heading";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { site, team } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Lumetech Technologies, a New Delhi software development team building premium SaaS, web, and mobile app products."
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-mesh-light py-20">
        <div className="container max-w-4xl text-center">
          <AnimatedSection>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-primary">About Lumetech</p>
            <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
              A senior software team for brands that need product quality and market clarity.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
              {site.name} helps startups and businesses build web apps, mobile apps, SaaS platforms,
              and conversion-focused websites with a lean, direct, engineering-led process.
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-20">
        <div className="container grid gap-6 md:grid-cols-2">
          <AnimatedSection>
            <Card className="glass h-full">
              <CardHeader>
                <Target className="h-6 w-6 text-primary" />
                <CardTitle>Mission</CardTitle>
                <CardDescription>
                  Build software that makes business growth easier: faster websites, sharper products,
                  cleaner operations, and digital experiences buyers trust.
                </CardDescription>
              </CardHeader>
            </Card>
          </AnimatedSection>
          <AnimatedSection delay={0.08}>
            <Card className="glass h-full">
              <CardHeader>
                <Telescope className="h-6 w-6 text-primary" />
                <CardTitle>Vision</CardTitle>
                <CardDescription>
                  Become the most trusted SaaS development agency for ambitious teams that want premium
                  design, practical engineering, and measurable outcomes without heavy agency overhead.
                </CardDescription>
              </CardHeader>
            </Card>
          </AnimatedSection>
        </div>
      </section>

      <section className="bg-card/35 py-20">
        <div className="container">
          <SectionHeading
            eyebrow="Team"
            title="Compact, senior, and close to the work."
            description="You collaborate with people who shape the product and write the code."
          />
          <div className="grid gap-5 md:grid-cols-3">
            {team.map((member, index) => (
              <AnimatedSection key={member.name} delay={index * 0.06}>
                <Card className="glass h-full">
                  <CardHeader>
                    <span className="flex h-12 w-12 items-center justify-center rounded-md bg-primary/10 text-primary">
                      <Users className="h-6 w-6" />
                    </span>
                    <CardTitle>{member.name}</CardTitle>
                    <p className="text-sm font-medium text-primary">{member.role}</p>
                    <CardDescription>{member.bio}</CardDescription>
                  </CardHeader>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
