import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Islam Essam — Android Software Engineer",
  description:
    "Android Developer with 5+ years of experience delivering 50+ applications using Kotlin & Java. Specializing in clean architecture, high-performance mobile apps, and modern Android development.",
  keywords: [
    "Android Developer",
    "Kotlin",
    "Jetpack Compose",
    "Mobile Engineer",
    "Islam Essam",
    "Software Engineer",
    "Clean Architecture",
  ],
  authors: [{ name: "Islam Essam" }],
  openGraph: {
    title: "Islam Essam — Android Software Engineer",
    description:
      "Building scalable, high-performance Android apps with modern architectures.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Islam Essam — Android Software Engineer",
    description:
      "Building scalable, high-performance Android apps with modern architectures.",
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
      className={`${inter.variable} ${poppins.variable} h-full antialiased dark`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                var theme = localStorage.getItem('portfolio-theme') || 'dark';
                document.documentElement.classList.toggle('dark', theme === 'dark');
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col font-[family-name:var(--font-inter)]">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
