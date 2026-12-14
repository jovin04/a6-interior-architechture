import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import SiteChrome from "@/components/SiteChrome";

const heading = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600"], variable: "--f-heading" });
const body = Jost({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--f-body" });

export const metadata = {
  title: "Your Studio | Interiors & Architecture",
  description: "Commercial and residential interior design and architecture.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable}`}>
      <body>
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
