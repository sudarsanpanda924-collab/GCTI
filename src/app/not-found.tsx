import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="section-shell grid min-h-[60vh] place-items-center py-16 text-center">
      <div className="max-w-lg rounded-[8px] border border-border bg-card p-8">
        <p className="text-sm font-black uppercase tracking-normal text-primary">404</p>
        <h1 className="mt-3 text-3xl font-black">Page not found</h1>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          The page you are looking for may have moved or does not exist.
        </p>
        <ButtonLink href="/" className="mt-6">
          Go home
        </ButtonLink>
      </div>
    </div>
  );
}
