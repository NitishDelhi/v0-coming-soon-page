import { Leaf, FlaskConical, Sprout } from "lucide-react";

const segments = [
  {
    icon: Sprout,
    title: "Biostimulants",
    description:
      "Revolutionary formulations designed to enhance crop growth, vigor, and yield potential.",
  },
  {
    icon: FlaskConical,
    title: "Biologicals",
    description:
      "Harnessing the power of nature to foster robust soil ecosystems and combat pests sustainably.",
  },
  {
    icon: Leaf,
    title: "Bionutrients",
    description:
      "Essential organic compounds curated to nourish plants, optimize nutrient uptake, and ensure thriving harvests.",
  },
];

export function FocusSegments() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {segments.map((segment) => (
        <div
          key={segment.title}
          className="group flex flex-col gap-4 rounded-2xl border border-border bg-card p-8 transition-all hover:border-primary/30 hover:shadow-lg"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
            <segment.icon className="h-6 w-6" />
          </div>
          <h3 className="font-serif text-xl text-foreground">
            {segment.title}
          </h3>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {segment.description}
          </p>
        </div>
      ))}
    </div>
  );
}
