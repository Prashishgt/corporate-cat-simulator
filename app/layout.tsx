import type { Metadata, Viewport } from "next";
import { Toaster } from "sonner";
import "./globals.css";

export const metadata: Metadata = {
  title: "Corporate Cat Simulator — Survive the Open Floor Plan",
  description:
    "A cursed idle game about being a cat with a 9-to-5. Knock coffee, ignore Slack, attend standup with zero updates.",
};

export const viewport: Viewport = {
  themeColor: "#0b0b12",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="relative min-h-screen">
        <div className="relative z-10">{children}</div>
        <Toaster
          position="bottom-right"
          theme="dark"
          richColors={false}
          toastOptions={{
            classNames: {
              toast:
                "panel !bg-panel/95 !border-white/10 !text-ink !shadow-glow-soft",
              title: "!text-ink !font-medium",
              description: "!text-muted",
            },
          }}
        />
      </body>
    </html>
  );
}
