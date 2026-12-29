import type { Metadata } from "next";
import React from 'react';

//import "./globals.css";
import "./assets/css/default.css";
import "./assets/css/layout.css";
import Header from "./components/header";
import Footer from "./components/footer";
import resume from "../src/data/resume";
import { pageTitle, siteDescription, siteName, siteUrl } from "../src/data/profile";
import content from "../src/data/content";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${pageTitle} | ${siteName}`,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  authors: [{ name: resume.name, url: `${siteUrl}/` }],
  creator: resume.name,
  openGraph: {
    url: '/',
    title: pageTitle,
    description: siteDescription,
    siteName,
    locale: content.meta.locale,
    type: 'profile',
    firstName: resume.about.firstName,
    lastName: resume.about.lastName,
  },
};

const themeInitScript = `
(function () {
  try {
    var stored = localStorage.getItem('theme');
    var isDark = stored ? stored === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.classList.toggle('dark', isDark);
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang={content.meta.lang}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <Header />
        <main className="page-main">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
