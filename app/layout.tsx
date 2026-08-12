import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://techenjaz.com"),
  title: { default: "TechEnjaz | Digital Engineering & IT Solutions", template: "%s | TechEnjaz" },
  description: "TechEnjaz helps businesses build, modernize, secure and scale technology through software engineering, IT infrastructure, cloud, DevOps, automation and enterprise IT solutions.",
  keywords: ["software development", "IT infrastructure", "cloud", "DevOps", "Linux", "automation", "enterprise IT", "TechEnjaz"],
  openGraph: { title: "TechEnjaz | Digital Engineering & IT Solutions", description: "Engineering technology. Enabling growth.", url: "https://techenjaz.com", siteName: "TechEnjaz", type: "website" },
  robots: { index: true, follow: true },
  alternates: { canonical: "https://techenjaz.com" }
};

export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body>{children}</body></html>;
}