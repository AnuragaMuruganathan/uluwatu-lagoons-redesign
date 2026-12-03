import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Uluwatu Lagoons | Retreat & Villas",
  description:
    "Private pool villas, tropical bungalows and a wellbeing retreat in Uluwatu, Bali.",
  icons: { icon: "/images/logo.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
