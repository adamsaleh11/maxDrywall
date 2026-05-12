import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Max Drywall Inc. | Ottawa Drywall & Renovation Contractor",
  description:
    "Professional drywall, taping, painting, basement finishing, and renovation services for homes and businesses in Ottawa and surrounding areas.",
  keywords: [
    "drywall contractor Ottawa",
    "basement finishing Ottawa",
    "renovation contractor Ottawa",
    "drywall repair Ottawa",
    "painting contractor Ottawa",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
