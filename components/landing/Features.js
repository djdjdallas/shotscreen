import { Layers, Smartphone, Download } from "lucide-react";

const features = [
  {
    icon: Layers,
    title: "Layer-based editing",
    description:
      "Every element is an independent, draggable layer. Move, resize, reorder, and rotate anything — no locked template slots.",
  },
  {
    icon: Smartphone,
    title: "Device mockup library",
    description:
      "Drop in realistic iPhone, Pixel, and iPad frames. Upload your screenshot and it auto-clips inside the device.",
  },
  {
    icon: Download,
    title: "Export at exact dimensions",
    description:
      "One click to download PNGs at the correct App Store (1290x2796) or Google Play (1080x1920) resolution.",
  },
];

export default function Features() {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
          Everything you need, nothing you don&apos;t
        </h2>
        <p className="mt-4 text-center text-muted-foreground text-lg">
          Purpose-built for app store screenshots. Not a general design tool.
        </p>
        <div className="mt-16 grid gap-8 sm:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-lg border bg-card p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] transition-shadow hover:shadow-md"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10">
                <feature.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
