import Image from "next/image";
import { Globe, Mail, Linkedin } from "lucide-react";
import { CountdownTimer } from "@/components/countdown-timer";
import { NotifyForm } from "@/components/notify-form";
import { FocusSegments } from "@/components/focus-segments";
import { StatsBar } from "@/components/stats-bar";
import { Platforms } from "@/components/platforms";

// Set your target launch date here
const LAUNCH_DATE = new Date("2026-06-01T00:00:00");

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Header */}
      <header className="fixed top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <Globe className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-semibold tracking-tight text-foreground">
              BioAg Linkages
            </span>
          </div>
          <a
            href="mailto:info@bioaglinkages.com"
            className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <Mail className="h-4 w-4" />
            <span className="hidden sm:inline">info@bioaglinkages.com</span>
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1">
        <section className="relative flex min-h-[90vh] items-center justify-center overflow-hidden pt-16">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/hero-bg.jpg"
              alt="Sustainable agriculture landscape"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-foreground/60" />
          </div>

          <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center gap-10 px-6 text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-background/20 bg-background/10 px-4 py-2 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              <span className="text-xs font-medium uppercase tracking-widest text-background/90">
                New Platform Launching Soon
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-balance font-serif text-4xl leading-tight text-background md:text-6xl lg:text-7xl">
              Bridging Innovators, Farmers & Markets
            </h1>

            <p className="max-w-2xl text-balance text-base leading-relaxed text-background/80 md:text-lg">
              Global BioAg Linkages connects stakeholders across the BioAgTech
              landscape. Our reimagined platform is coming soon with powerful
              tools, insights, and community to transform sustainable
              agriculture.
            </p>

            {/* Countdown */}
            <div className="rounded-2xl border border-background/10 bg-background/10 px-6 py-6 backdrop-blur-sm md:px-10 md:py-8">
              <CountdownTimer targetDate={LAUNCH_DATE} />
            </div>

            {/* Email Signup */}
            <div className="w-full max-w-md">
              <NotifyForm />
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="border-b border-border bg-card py-16">
          <div className="mx-auto max-w-5xl px-6">
            <StatsBar />
          </div>
        </section>

        {/* About Section */}
        <section className="py-20 md:py-28">
          <div className="mx-auto max-w-5xl px-6">
            <div className="flex flex-col items-center gap-4 text-center">
              <span className="text-xs font-medium uppercase tracking-widest text-accent">
                About Us
              </span>
              <h2 className="max-w-2xl text-balance font-serif text-3xl text-foreground md:text-4xl">
                Connecting the Global BioAgTech Ecosystem Since 2017
              </h2>
              <p className="max-w-2xl text-balance text-sm leading-relaxed text-muted-foreground md:text-base">
                Global BioAg Linkages is a worldwide outreach linking together
                stakeholders, academia, farmers, startups, established companies,
                and scientists with a common goal: sustainability. We partner
                with BioAg entrepreneurs through our fractional globally local
                team members.
              </p>
            </div>
          </div>
        </section>

        {/* Focus Segments */}
        <section className="bg-card py-20 md:py-28">
          <div className="mx-auto max-w-5xl px-6">
            <div className="mb-14 flex flex-col items-center gap-4 text-center">
              <span className="text-xs font-medium uppercase tracking-widest text-accent">
                Our Focus
              </span>
              <h2 className="max-w-xl text-balance font-serif text-3xl text-foreground md:text-4xl">
                Core Segments Driving Sustainable Agriculture
              </h2>
            </div>
            <FocusSegments />
          </div>
        </section>

        {/* Platforms Section */}
        <section className="py-20 md:py-28">
          <div className="mx-auto max-w-5xl px-6">
            <div className="mb-14 flex flex-col items-center gap-4 text-center">
              <span className="text-xs font-medium uppercase tracking-widest text-accent">
                BioAg World Platforms
              </span>
              <h2 className="max-w-xl text-balance font-serif text-3xl text-foreground md:text-4xl">
                Comprehensive Platforms for Every BioAg Need
              </h2>
              <p className="max-w-xl text-balance text-sm leading-relaxed text-muted-foreground md:text-base">
                Expert support and personalized solutions delivered through our
                integrated BioAg World platforms.
              </p>
            </div>
            <Platforms />
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-primary py-20 md:py-28">
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-8 px-6 text-center">
            <h2 className="text-balance font-serif text-3xl text-primary-foreground md:text-4xl">
              Be the First to Experience Our New Platform
            </h2>
            <p className="max-w-lg text-balance text-sm leading-relaxed text-primary-foreground/70 md:text-base">
              Join our community of innovators, farmers, and industry leaders.
              Get early access and exclusive updates delivered straight to your
              inbox.
            </p>
            <div className="w-full max-w-md">
              <NotifyForm />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-10">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 px-6 md:flex-row md:justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary">
              <Globe className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-sm font-semibold text-foreground">
              Global BioAg Linkages
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a
              href="mailto:info@bioaglinkages.com"
              className="text-muted-foreground transition-colors hover:text-foreground"
              aria-label="Email"
            >
              <Mail className="h-5 w-5" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-foreground"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href="https://bioaglinkages.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-foreground"
              aria-label="Website"
            >
              <Globe className="h-5 w-5" />
            </a>
          </div>
          <p className="text-xs text-muted-foreground">
            {"© 2026 Global BioAg Linkages. All rights reserved."}
          </p>
        </div>
      </footer>
    </div>
  );
}
