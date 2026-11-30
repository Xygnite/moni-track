import type { Metadata, Viewport } from "next";
import { Nunito, Sniglet } from "next/font/google";
import { currentUser } from "@/lib/session";
import { DEFAULT_THEME, THEMES } from "@/lib/themes";
import "./globals.css";

const nunito = Nunito({ variable: "--font-nunito", subsets: ["latin"] });
const sniglet = Sniglet({ variable: "--font-sniglet", weight: ["400", "800"], subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Moni Track",
  description: "A cute money tracker",
  // iOS ignores SVG touch icons, so the home-screen icon needs the PNG.
  icons: { icon: "/icon.svg", apple: "/apple-icon.png" },
  appleWebApp: { capable: true, title: "Moni", statusBarStyle: "default" },
};

const userTheme = async () => (await currentUser())?.theme ?? DEFAULT_THEME;

export async function generateViewport(): Promise<Viewport> {
  const theme = await userTheme();
  return { width: "device-width", initialScale: 1, themeColor: THEMES.find((t) => t.id === theme)?.bar };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme={await userTheme()} className={`${nunito.variable} ${sniglet.variable}`}>
      <body>{children}</body>
    </html>
  );
}
