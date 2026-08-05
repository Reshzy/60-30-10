import { Space_Grotesk } from "next/font/google";

import "@/components/v1/v1.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export default function V1Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      data-design="v1"
      className={`${spaceGrotesk.variable} flex min-h-svh flex-col bg-background text-foreground antialiased`}
    >
      {children}
    </div>
  );
}
