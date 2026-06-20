import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "CareerCoachIJ | Study in Germany | Career Guidance & Coaching",
    template: "%s | CareerCoachIJ",
  },
  description:
    "Affordable study, work & life in Germany, Austria & Luxembourg. Career guidance, coach certification, scholarship checker, and student success stories by Irshan Jaffer @career_coachij.",
  keywords: [
    "study in germany",
    "career coaching",
    "germany migration",
    "free masters germany",
    "scholarship checker",
    "ausbildung",
    "career guidance",
    "coach certification",
    "study abroad",
    "CareerCoachIJ",
    "Admigo",
  ],
  authors: [{ name: "Irshan Jaffer", url: "https://www.instagram.com/career_coachij" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "CareerCoachIJ",
    title: "CareerCoachIJ | Study in Germany | Career Guidance & Coaching",
    description:
      "Your one-stop platform for studying abroad in Germany, career guidance, coach certification, and scholarship matching.",
  },
  twitter: {
    card: "summary_large_image",
    title: "CareerCoachIJ | Study in Germany",
    description: "Affordable study, work & life in Germany. 22K+ community.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${poppins.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
