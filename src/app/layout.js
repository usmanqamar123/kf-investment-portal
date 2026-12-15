import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ToastProvider } from "@/app/components/ToastProvider";


// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

export const metadata = {
  title: "Global Investment Portal | Knight Frank UAE",
  description: "Discover global commercial real estate investment opportunities.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={' h-full antialiased'}
      // ${geistSans.variable} ${geistMono.variable}
    >
      <body className="min-h-full flex flex-col">
        
         <ToastProvider>
          
          {children}
          </ToastProvider>
          </body>
    </html>
  );
}
