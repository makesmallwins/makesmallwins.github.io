import { Fraunces, Nunito } from "next/font/google";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--cs-display",
  display: "swap",
});

const body = Nunito({
  subsets: ["latin"],
  variable: "--cs-body",
  display: "swap",
});

export default function Layout({ children }) {
  return <div className={`${display.variable} ${body.variable}`}>{children}</div>;
}
