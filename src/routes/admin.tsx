import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/admin")({
  component: AdminCloakedNotFound,
});

function AdminCloakedNotFound() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center">
      <div className="w-full max-w-md space-y-4">
        <h1 className="font-display text-7xl text-foreground font-semibold">404</h1>
        <h2 className="font-display text-2xl text-foreground">Page Not Found</h2>
        <p className="text-muted-foreground text-xs leading-relaxed max-w-xs mx-auto">
          The requested boutique resource could not be found or has been relocated.
        </p>
        <div className="pt-4">
          <a
            href="/"
            className="inline-flex items-center px-6 py-2.5 rounded-full border border-border text-xs uppercase tracking-[0.25em] text-foreground hover:bg-foreground hover:text-background transition-all"
          >
            Return to Atelier
          </a>
        </div>
      </div>
    </div>
  );
}
