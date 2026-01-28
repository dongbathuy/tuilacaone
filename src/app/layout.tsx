import type { Metadata } from "next";
import { Exo_2, Orbitron } from "next/font/google";
import "./globals.css";

const exo2 = Exo_2({
  variable: "--font-exo2",
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "600", "700"],
});

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "TUI LA CAO NE // CYBER SHOP",
  description:
    "Premium streetwear & footwear collection. Retro-futuristic style. Height-boosting shoes. Shop on Shopee.",
  keywords: [
    "giày da",
    "giày tăng chiều cao",
    "chelsea boots",
    "giày derby",
    "streetwear",
    "cyberpunk fashion",
    "shopee",
    "tuilacaone",
  ],
  openGraph: {
    title: "TUI LA CAO NE // CYBER SHOP",
    description:
      "Premium streetwear & footwear. Retro-futuristic style. Height-boosting technology.",
    type: "website",
    locale: "vi_VN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className="dark">
      <body
        className={`${exo2.variable} ${orbitron.variable} antialiased`}
        style={{
          fontFamily: "var(--font-exo2), system-ui, sans-serif",
        }}
      >
        {children}
      </body>
    </html>
  );
}
