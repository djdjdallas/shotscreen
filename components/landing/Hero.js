import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="flex flex-col items-center justify-center px-6 pt-32 pb-20 text-center">
      <div className="inline-flex items-center rounded-full border px-4 py-1.5 text-sm text-muted-foreground mb-8">
        Free during beta — no account required
      </div>
      <h1 className="max-w-3xl text-5xl font-bold tracking-tight leading-[1.1] sm:text-6xl lg:text-7xl">
        App Store screenshots without the{" "}
        <span className="text-primary">template prison</span>
      </h1>
      <p className="mt-6 max-w-xl text-lg text-muted-foreground leading-relaxed">
        A layer-based canvas editor built for indie developers. Drag device
        frames, add text, pick backgrounds, and export at exact App Store and
        Google Play dimensions.
      </p>
      <div className="mt-10 flex gap-4">
        <Link href="/editor">
          <Button size="lg" className="text-base px-8 h-12">
            Start Creating — Free
          </Button>
        </Link>
      </div>
      <p className="mt-4 text-sm text-muted-foreground">
        No sign-up. No watermark. Just open and build.
      </p>
    </section>
  );
}
