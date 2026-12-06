import type { ReactNode } from "react";

/** Shared page frame for the privacy policy and terms of service.
 *  Mobile-first, centered column that reads well both on the web and
 *  inside the app's in-app WebView. */
export default function LegalShell({
  title,
  effective,
  children,
}: {
  title: string;
  effective: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-full flex-1 bg-white dark:bg-black">
      <article className="legal mx-auto max-w-2xl px-5 py-12 sm:px-8 sm:py-16">
        <header className="mb-8">
          <span className="text-sm font-medium text-zinc-500">Yarn House</span>
          <h1 className="mt-4 text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-3xl">
            {title}
          </h1>
          <p className="mt-2 text-sm text-zinc-500">{effective}</p>
        </header>

        {children}
      </article>
    </div>
  );
}
