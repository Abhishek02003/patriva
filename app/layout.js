import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SessionWrapper from "@/components/SessionWrapper";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Patriva",
  description: "This website is a crowdfunding platform for creators.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* Full layout wrapper */}
        <div className="flex flex-col min-h-screen bg-slate-950 text-white">
          <SessionWrapper>

          {/* Navbar fixed at the top */}
          <Navbar />

          {/* Main Content */}
          <main className="flex-grow w-full relative">
            {/* Background gradient */}
            <div className="bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 min-h-full">
              {/* Push content below navbar (mt-16 = navbar height) */}
              <div className="relative z-10 mt-16">{children}</div>
            </div>
          </main>

          {/* Footer stays at the bottom */}
          <Footer />
          </SessionWrapper>
        </div>
      </body>
    </html>
  );
}
