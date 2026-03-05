import type { Metadata } from "next";
import "./globals.css";
import WhatsAppButton from "@/src/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "Crestontech Engineering | Building Foundations That Last",
  description: "Experts in piling, geotechnical engineering, and building construction in Lagos, Nigeria.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}

