import Hero from "@/components/landing/Hero";
import Features from "@/components/landing/Features";
import CTA from "@/components/landing/CTA";

export default function Home() {
  return (
    <div className="min-h-screen">
      <header className="flex items-center justify-between px-6 py-4 border-b">
        <div className="text-lg font-bold tracking-tight">
          Screen<span className="text-primary">Craft</span>
        </div>
        <nav className="flex items-center gap-6">
          <a
            href="/editor"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Open Editor
          </a>
        </nav>
      </header>
      <main>
        <Hero />
        <Features />
        <CTA />
      </main>
      <footer className="border-t px-6 py-8 text-center text-sm text-muted-foreground">
        Built for indie developers who ship.
      </footer>
    </div>
  );
}
