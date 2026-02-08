import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function CTA() {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-2xl rounded-2xl bg-primary/5 border border-primary/10 p-12 text-center">
        <h2 className="text-3xl font-bold tracking-tight">
          Ready to ditch the templates?
        </h2>
        <p className="mt-4 text-muted-foreground text-lg">
          Open the editor, drag in your screenshots, and export in minutes.
          Free during beta.
        </p>
        <div className="mt-8">
          <Link href="/editor">
            <Button size="lg" className="text-base px-8 h-12">
              Open the Editor
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
