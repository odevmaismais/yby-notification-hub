import type { Metadata } from "next";
import { Montserrat, Inter, IBM_Plex_Mono } from "next/font/google";
import { DashboardLayout } from "@/components/DashboardLayout";
import { GlobalProvider } from "@/context/GlobalContext";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Yby - Notification Hub",
  description: "Enterprise Class Notification Hub Prototype",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${montserrat.variable} ${ibmPlexMono.variable} antialiased`}
      >
        <GlobalProvider>
          <DashboardLayout>
            {children}
          </DashboardLayout>
        </GlobalProvider>
      </body>
    </html>
  );
}
