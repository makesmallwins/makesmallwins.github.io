import { DM_Sans, DM_Serif_Display } from "next/font/google";
import "./globals.css";

const sans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const serif = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://makesmallwins.github.io"),
  title: "Make Small Wins",
  description:
    "Automations, websites, and custom software for small businesses. Less busywork, more small wins.",
  openGraph: {
    title: "Make Small Wins",
    description:
      "Automations, websites, and custom software for small businesses.",
    type: "website",
    url: "/",
    siteName: "Make Small Wins",
  },
  twitter: {
    card: "summary_large_image",
    title: "Make Small Wins",
    description:
      "Automations, websites, and custom software for small businesses.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
