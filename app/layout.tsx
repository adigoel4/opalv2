import type { Metadata } from "next";
import { Montserrat, Merriweather, Source_Code_Pro } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/layout/sidebar";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
});

const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
  variable: "--font-merriweather",
});

const sourceCodePro = Source_Code_Pro({
  subsets: ["latin"],
  variable: "--font-source-code-pro",
});

export const metadata: Metadata = {
  title: "Opal - AI Dental Scribe",
  description: "Modern AI-powered dental visit management",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${montserrat.variable} ${merriweather.variable} ${sourceCodePro.variable} font-sans antialiased bg-muted`}
      >
        {/* Dark border frame around entire app */}
        <div className="h-screen bg-muted p-3">
          <div className="h-full overflow-hidden">
            <div className="flex h-full overflow-hidden relative">
              {/* Background Sidebar Layer */}
              <div className="absolute inset-0 z-0">
                <Sidebar />
              </div>
              
              {/* Elevated Main Content */}
              <div className="flex-1 relative z-10 ml-80">
                <main className="h-full bg-card backdrop-blur-md rounded-l-2xl rounded-t-2xl rounded-br-2xl border shadow-xl overflow-auto">
                  <div className="h-full">
                    {children}
                  </div>
                </main>
              </div>
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}
