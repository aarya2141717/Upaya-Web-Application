import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Upaya — Local hands, real peace of mind",
  description: "Find trusted local service providers and helpful services in your neighborhood.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <html lang="en"><body>{children}</body></html>;
}
