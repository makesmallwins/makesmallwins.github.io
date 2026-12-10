import { Barlow, Bebas_Neue, Permanent_Marker } from "next/font/google";

const display = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--cs-display",
  display: "swap",
});

const body = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--cs-body",
  display: "swap",
});

const marker = Permanent_Marker({
  subsets: ["latin"],
  weight: "400",
  variable: "--cs-marker",
  display: "swap",
});

export default function Layout({ children }) {
  return (
    <div className={`${display.variable} ${body.variable} ${marker.variable}`}>
      {children}
    </div>
  );
}
