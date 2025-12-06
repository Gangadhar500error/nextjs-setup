// app/layout.tsx  (SERVER)
import type { Metadata } from "next";
import "./globals.css";
import ClientLayout from "@/app/ClientLayout";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.leadsconqr.com"),
  title: {
    default: "LeadsConqr – Education CRM for Smarter Admissions",
    template: "%s | LeadsConqr",
  },
  description: "Streamline admissions, manage leads, and boost enrollments with a purpose-built Education CRM for institutions.",
  // ... include the rest of your existing metadata (openGraph, twitter, icons, robots, etc.)
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="light">
      <body>
        {/* ClientLayout is a client component that will conditionally render Navbar/Footer */}
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
