import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Sidebar } from "@/components/sidebar";
import { Header } from "@/components/header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AWS SAA-C03 Notes — Củng cố kiến thức & ôn luyện",
  description:
    "Trang web ghi chú, ôn luyện chứng chỉ AWS Certified Solutions Architect Associate (SAA-C03). Outline khóa học, search, cheat sheet, quiz và diagrams.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {/* Sidebar is fixed/absolute positioned, completely independent */}
          <Sidebar />

          {/* Main content area - offset on desktop for sidebar */}
          <div className="min-h-screen lg:pl-64">
            <Header />
            <main className="px-4 py-6 lg:px-8 lg:py-8">{children}</main>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
