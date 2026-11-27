import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  HeadContent,
  Link,
  Outlet,
  Scripts,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
} from "@tanstack/react-router";
import { type ReactNode } from "react";
import { Toaster } from "sonner";

import appCss from "../styles.css?url";
import { ChatWidget } from "../components/chatbot";
import { SiteFooter, SiteHeader } from "../components/site-chrome";
import { AuthProvider } from "../lib/auth";
import { LangProvider } from "../lib/i18n";

function NotFoundComponent() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <span className="font-display text-[8rem] leading-none text-gold">404</span>
      <h2 className="mt-2 text-2xl font-semibold">Page not found</h2>
      <Link
        to="/"
        className="mt-6 inline-flex items-center rounded-full bg-lime px-5 py-2.5 text-sm font-semibold text-ink transition-transform hover:scale-105"
      >
        Back home
      </Link>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  console.error(error);
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <h1 className="font-display text-4xl">Something went wrong</h1>
      <p className="mt-2 max-w-md text-sm text-muted-foreground">Please try again, or go back to the home page.</p>
      <div className="mt-6 flex flex-wrap justify-center gap-2">
        <button
          onClick={() => {
            router.invalidate();
            reset();
          }}
          className="inline-flex items-center rounded-full bg-lime px-5 py-2.5 text-sm font-semibold text-ink"
        >
          Try again
        </button>
        <a href="/" className="inline-flex items-center rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold">
          Go home
        </a>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Imran Autos — ATV Quad Bikes, UTVs & Go-Karts in Dhaka" },
      {
        name: "description",
        content:
          "Imran Autos (ATV Quad Bike BD): ATV quad bikes, UTVs, go-karts, golf carts and electric buggies in Dhaka. See what's in stock, book a showroom visit or order online.",
      },
      { property: "og:title", content: "Imran Autos — ATV Quad Bike BD" },
      { property: "og:description", content: "ATV quad bikes, UTVs, go-karts and electric vehicles in Dhaka, Bangladesh." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/logo-full.jpg" },
      { name: "theme-color", content: "#12110f" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.png", type: "image/png" }, { rel: "apple-touch-icon", href: "/favicon.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Hind+Siliguri:wght@400;500;600;700&family=Inter:wght@400;500;600;700;800&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const isAdminArea = useRouterState({ select: (s) => s.location.pathname.startsWith("/admin") });

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <LangProvider>
          {isAdminArea ? (
            <Outlet />
          ) : (
            <div className="flex min-h-dvh flex-col">
              <SiteHeader />
              <main className="flex-1">
                <Outlet />
              </main>
              <SiteFooter />
              <ChatWidget />
            </div>
          )}
          <Toaster position="top-center" richColors />
        </LangProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}
