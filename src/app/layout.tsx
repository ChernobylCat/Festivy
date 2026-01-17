import { type Metadata } from "next";
import { Poppins } from "next/font/google";
import { cn } from "~/lib/utils";
import "~/styles/globals.css";
import ClerkClientProvider from "./providers/ClerkClientProvider";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Festify",
  description: "An Event Platform Management",
  icons: [{ url: "/assets/images/logo.svg" }],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <ClerkClientProvider>
      <html lang="en" className={cn(poppins.variable)}>
        <body>{children}</body>
      </html>
    </ClerkClientProvider>
  );
}
