import { Inter, Newsreader } from "next/font/google";

const display = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--cs-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--cs-body",
  display: "swap",
});

export default function Layout({ children }) {
  return <div className={`${display.variable} ${body.variable}`}>{children}</div>;
}
