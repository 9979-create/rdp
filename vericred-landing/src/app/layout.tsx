import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "VeriCred - Verify Digital Certificates",
  description: "The trust layer for coaches, mentors, and students. Stop guessing. Start verifying.",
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
      </body>
    </html>
  );
}
