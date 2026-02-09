import Image from "next/image";
import { Globe } from "lucide-react";

export default function Page() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-bg.jpg"
          alt="Sustainable agriculture landscape"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-foreground/65" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center gap-8 px-6 text-center">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary">
            <Globe className="h-6 w-6 text-primary-foreground" />
          </div>
          <span className="text-xl font-semibold tracking-tight text-background">
            BioAg Linkages
          </span>
        </div>

        {/* Animated dot badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-background/20 bg-background/10 px-5 py-2.5 backdrop-blur-sm">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-background/90">
            In the works
          </span>
        </div>

        {/* Main heading */}
        <h1 className="text-balance font-serif text-5xl leading-tight text-background md:text-7xl lg:text-8xl">
          Coming Soon
        </h1>

        {/* Subtext */}
        <p className="max-w-lg text-balance text-base leading-relaxed text-background/70 md:text-lg">
          Something better is on the way. We are reimagining our platform to
          better connect innovators, farmers, and markets across the BioAgTech
          landscape.
        </p>

        {/* Divider line */}
        <div className="h-px w-16 bg-background/20" />

        {/* Contact */}
        <p className="text-sm text-background/50">
          {"Reach us at "}
          <a
            href="mailto:info@bioaglinkages.com"
            className="text-background/80 underline underline-offset-4 transition-colors hover:text-background"
          >
            info@bioaglinkages.com
          </a>
        </p>
      </div>
    </main>
  );
}
