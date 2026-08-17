import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import CanvasBackground from "@/components/CanvasBackground";
import TerminalInterface from "@/components/TerminalInterface";
import CustomCursor from "@/components/CustomCursor"; // Import cursor
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ["latin"],
  display: 'swap',
  variable: '--font-jetbrains-mono',
});

export const metadata: Metadata = {
  title: "Lokesh S. | Systems Engineer",
  description: "A technical portfolio exploring advanced web architecture.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${jetbrainsMono.className} antialiased cursor-none md:cursor-none`}>
        {/* Interactive Custom Cursor */}
        <CustomCursor />
        
        {/* Background & Terminal */}
        <CanvasBackground />
        <TerminalInterface />
        
        <main className="relative z-10 p-8">
          {children}
        </main>
      </body>
    </html>
  );
}