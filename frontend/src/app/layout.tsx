import './globals.css';
import React from 'react';

export const metadata = {
  title: 'XDR Threat Detection Platform | Enterprise SOC',
  description: 'Extended Detection and Response (XDR) Threat Intelligence and Incident Response Platform',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#070A12] text-slate-100 antialiased selection:bg-cyan-500 selection:text-black">
        {children}
      </body>
    </html>
  );
}
