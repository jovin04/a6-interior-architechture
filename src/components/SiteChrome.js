"use client";
import { usePathname } from "next/navigation";
import Preloader from "./Preloader";
import Header from "./Header";
import Footer from "./Footer";

// Public pages get the preloader, header and footer. The admin panel does not.
export default function SiteChrome({ children }) {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return children;
  return (
    <>
      <Preloader />
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}
