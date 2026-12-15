import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { NotFound } from "@/components/not-found";
import appCss from "../styles.css?url";

const DESCRIPTION =
  "Zigh Rountree-Custer, 6+ years as a U.S. Marine Corps veteran. A.A. in General Studies (hybrid), Golden Gate University, starting January 2027. Entry-level pentesting, SOC, and apprentice web and app roles. Nashville or remote.";

function publicAppHost(raw: string | undefined) {
  const host = String(raw ?? "")
    .split(",")[0]
    .trim()
    .split(":")[0]
    .toLowerCase();
  if (!host || !/^[a-z0-9.-]+$/.test(host) || !host.includes(".")) return "";
  if (/^\d{1,3}(?:\.\d{1,3}){3}$/.test(host)) return "";
  if (
    host === "vercel.app" ||
    host.endsWith(".vercel.app") ||
    host === "vercel.com" ||
    host.endsWith(".vercel.com")
  ) {
    return "";
  }
  return host;
}

function shareHost() {
  const fromEnv = publicAppHost(import.meta.env.VITE_PUBLIC_HOSTNAME);
  if (fromEnv) return fromEnv;
  if (typeof window !== "undefined") {
    const fromWindow = publicAppHost(window.location.hostname);
    if (fromWindow) return fromWindow;
  }
  return "zighresume.com";
}

export const Route = createRootRoute({
  head: () => {
    const host = shareHost();
    const ogImage = host ? `https://${host}/og.jpg` : "";
    const xBanner = host ? `https://${host}/x-banner.jpg` : "";
    return {
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { title: "Zigh Rountree-Custer" },
        { name: "description", content: DESCRIPTION },
        { name: "robots", content: "index, follow" },
        { name: "theme-color", content: "#071422" },
        { property: "og:title", content: "Zigh Rountree-Custer" },
        { property: "og:description", content: DESCRIPTION },
        { property: "og:type", content: "website" },
        ...(host ? [{ property: "og:url", content: `https://${host}/` }] : []),
        ...(ogImage
          ? [
              { property: "og:image", content: ogImage },
              { property: "og:image:width", content: "1200" },
              { property: "og:image:height", content: "630" },
            ]
          : []),
        ...(xBanner
          ? [
              { property: "x:game:image", content: xBanner },
              { property: "x:game:image:width", content: "1200" },
              { property: "x:game:image:height", content: "264" },
            ]
          : []),
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: "Zigh Rountree-Custer" },
        { name: "twitter:description", content: DESCRIPTION },
        ...(ogImage ? [{ name: "twitter:image", content: ogImage }] : []),
      ],
      links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600&display=swap",
      },
      { rel: "icon", href: "/favicon.ico", sizes: "32x32" },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      ...(host ? [{ rel: "canonical", href: `https://${host}/` }] : []),
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
      ],
    };
  },
  component: () => (
    <html lang="en" className="antialiased" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <Outlet />
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  ),
  notFoundComponent: NotFound,
});
