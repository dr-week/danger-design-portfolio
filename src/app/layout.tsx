import type { Metadata } from "next";
import { Space_Grotesk, Caveat } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/ui/SmoothScrollProvider";
import CursorFollower from "@/components/ui/CursorFollower";
import DesktopCanvasGate from "@/components/ui/DesktopCanvasGate";
import MobileDesktopNotice from "@/components/ui/MobileDesktopNotice";
import WelcomeShutter from "@/components/ui/WelcomeShutter";
import DigitalFireTrail from "@/components/effects/DigitalFireTrail";
import { ThemeProvider } from "@/components/ui/ThemeProvider";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
});

export const metadata: Metadata = {
  title: "Dishant Naik | UI/UX Developer & Video Editor in Goa",
  description:
    "I design clean, fast interfaces and edit professional videos. Freelance frontend developer and 3D designer based in Goa.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#0A0A0B" />
        <link rel="preconnect" href="https://www.youtube-nocookie.com" />
        <link rel="preconnect" href="https://www.youtube.com" />
        <link rel="preconnect" href="https://i.ytimg.com" />
        <link rel="preconnect" href="https://googlevideo.com" />
      </head>
      <body
        className={`${spaceGrotesk.variable} ${caveat.variable} font-sans antialiased w-full overflow-x-hidden overscroll-y-contain min-h-screen`}
        suppressHydrationWarning
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <WelcomeShutter />
          <DigitalFireTrail />
          <DesktopCanvasGate />
          <CursorFollower />
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
          <MobileDesktopNotice />
        </ThemeProvider>
      </body>
    </html>
  );
}
