import { DM_Sans } from "next/font/google";
import "./globals.css";

const dm = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm",
  display: "swap",
});

export const metadata = {
  title: "Administration — Christ Ma Réponse",
  description: "Tableau de bord éditorial",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className={`${dm.variable} min-h-dvh bg-slate-950 font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
