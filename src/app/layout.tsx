import "../app/globals.css";
import { ReactNode } from "react";
export const metadata = {
  title: "My Next.js 15 Site",
  description: "Simple Next.js + Tailwind site",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50">
        <main className="container mx-auto p-6">{children}</main>
      </body>
    </html>
  );
}
