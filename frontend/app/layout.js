import { DM_Sans, Lora, Playfair_Display } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import { ToastProvider } from "@/components/ToastProvider";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ),
  title: {
    default: "Christ Ma Réponse",
    template: "%s — Christ Ma Réponse",
  },
  description:
    "Une plateforme chrétienne pour l’évangélisation, la méditation biblique et l’accompagnement spirituel.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body
        className={`${playfair.variable} ${lora.variable} ${dmSans.variable} min-h-dvh`}
      >
        <ToastProvider>
          <Nav />
          <main>{children}</main>
          <Footer />
        </ToastProvider>
      </body>
    </html>
  );
}
