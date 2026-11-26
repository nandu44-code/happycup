import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import SmoothScroll from "@/components/SmoothScroll";
import Footer from "@/components/Footer";
export const metadata: Metadata = {
  title: {
    default: "Happy Cup — Coffee, food & good mood",
    template: "%s | Happy Cup",
  },
  description:
    "A happy little place for thoughtfully made coffee, delicious bites and good company.",
  openGraph: {
    title: "Happy Cup — Coffee, food & good mood",
    description:
      "A happy little place for thoughtfully made coffee, delicious bites and good company.",
    type: "website",
  },
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SmoothScroll>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
