import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { FooterCta } from "@/components/layout/FooterCta";
import { Footer } from "@/components/layout/Footer";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DRGEM Healthcare | Diagnostic X-ray Systems",
  description:
    "DRGEM is a leading global provider of innovative diagnostic X-ray systems, stationary and mobile digital radiography solutions, and medical imaging software.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${poppins.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-[#1a1a1a] font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <FooterCta />
        <Footer />
      </body>
    </html>
  );
}
