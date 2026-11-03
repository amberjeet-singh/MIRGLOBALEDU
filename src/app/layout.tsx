import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: "Mir Global | International University Partnerships & Institutional Advisory",
    template: "%s | Mir Global",
  },
  description:
    "Mir Global helps Indian universities convert internationalisation goals into active global partnerships, student exchange programmes and revenue-generating academic collaborations.",
  keywords: [
    "university internationalisation",
    "international academic partnerships",
    "Indian universities global collaborations",
    "student exchange programmes",
    "faculty mobility",
    "academic delegations",
    "institutional advisory",
  ],
  authors: [{ name: "Mir Global" }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F7F7F3] text-[#10243A] font-sans selection:bg-[#173B59] selection:text-[#F7F7F3]">
        <Navbar />
        <main className="flex-grow pt-[69px]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
