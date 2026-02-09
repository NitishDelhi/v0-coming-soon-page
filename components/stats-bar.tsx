const stats = [
  { value: "35K+", label: "Global Subscribers" },
  { value: "50+", label: "Countries Reached" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "2017", label: "Established" },
];

export function StatsBar() {
  return (
    <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.label} className="flex flex-col items-center gap-1 text-center">
          <span className="font-serif text-3xl md:text-4xl text-primary">
            {stat.value}
          </span>
          <span className="text-xs uppercase tracking-widest text-muted-foreground">
            {stat.label}
          </span>
        </div>
      ))}
    </div>
  );
}
