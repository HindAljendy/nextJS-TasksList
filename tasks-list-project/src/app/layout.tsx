import type { Metadata } from "next";
import "./globals.css";
import { Inter } from 'next/font/google'
import { ToastContainer } from 'react-toastify';


/* font optimization : */
const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: "Tasks List App",
  description: "Tasks List App for managing my tasks",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode; }>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ToastContainer  theme="colored" position="top-center"/>
        
        <main className="container">
          {children}
        </main>
      </body>
    </html>
  );
}
