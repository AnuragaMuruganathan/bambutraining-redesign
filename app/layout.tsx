import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const description =
  "Join Bambu Training – the official programming of Bambu Fitness. 6 pathways, 1 platform. Online fitness programs for everyday athletes worldwide.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.bambutraining.com"),
  title: "Bambu Training | Functional Online Fitness",
  description,
  openGraph: {
    title: "Bambu Training | Functional Online Fitness",
    description,
    type: "website",
  },
  twitter: { card: "summary_large_image", description },
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${poppins.variable} antialiased`}>
      {/* Bambu's Adobe Fonts kit (Soleil) only serves on bambutraining.com, so previews and
          localhost skip the blocking request and use the Poppins fallback. */}
      {process.env.VERCEL_ENV === "production" && (
        <head>
          <link rel="preconnect" href="https://use.typekit.net" crossOrigin="" />
          <link rel="stylesheet" href="https://use.typekit.net/aty1mlg.css" />
        </head>
      )}
      <body className="min-h-dvh">
        {children}
        <span id="new-tab" hidden>
          Opens in a new tab
        </span>
      </body>
    </html>
  );
}
