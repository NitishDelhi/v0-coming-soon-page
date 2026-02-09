import { Presentation, BookOpen, Users, GraduationCap } from "lucide-react";

const platforms = [
  {
    icon: Presentation,
    name: "BAW Congress & Expo",
    tagline: "The Event By the Industry, For the Industry",
  },
  {
    icon: BookOpen,
    name: "BAW Digest",
    tagline: "One-Stop Resource for Global BioAg Insights",
  },
  {
    icon: Users,
    name: "BAW Advisory",
    tagline: "Integrated Business and Mentoring Services",
  },
  {
    icon: GraduationCap,
    name: "BAW Academy",
    tagline: "Interactive Training Modules with Industry Pioneers",
  },
];

export function Platforms() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {platforms.map((platform) => (
        <div
          key={platform.name}
          className="flex flex-col items-center gap-3 rounded-xl border border-border bg-card/60 p-6 text-center transition-all hover:bg-card hover:shadow-md"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/20 text-accent">
            <platform.icon className="h-5 w-5" />
          </div>
          <h4 className="text-sm font-semibold text-foreground">
            {platform.name}
          </h4>
          <p className="text-xs leading-relaxed text-muted-foreground">
            {platform.tagline}
          </p>
        </div>
      ))}
    </div>
  );
}
