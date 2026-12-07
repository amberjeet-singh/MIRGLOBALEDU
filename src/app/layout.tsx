import type { Metadata, Viewport } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const serif = Source_Serif_4({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#10243A",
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

// Runs before first paint: enables scroll-reveal styles only when JS is available.
// If the app has not hydrated within 4s, reveal everything so content is never hidden.
const revealBootstrap = `(function(){var d=document.documentElement;d.classList.add('js');setTimeout(function(){if(!d.hasAttribute('data-hydrated')){d.classList.remove('js')}},4000)})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${serif.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: revealBootstrap }} />
      </head>
      <body className="min-h-full flex flex-col bg-[#F7F7F3] text-[#10243A] font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:shadow"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main" className="flex-grow pt-[var(--nav-height)]">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
