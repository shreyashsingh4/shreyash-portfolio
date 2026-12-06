import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { profileData } from "@/data/profile";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollToTop } from "@/components/ui/ScrollToTop";
import { AmbientGoldMotion } from "@/components/ui/AmbientGoldMotion";

const inter = Inter({
subsets: ["latin"],
variable: "--font-inter",
display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
subsets: ["latin"],
variable: "--font-jetbrains",
display: "swap",
});

export const metadata: Metadata = {
metadataBase: new URL(profileData.seo.siteUrl),
title: {
default: profileData.seo.siteTitle,
template: `%s | ${profileData.fullName}`,
},
description: profileData.seo.description,
keywords: [
"Shreyash Singh",
"Software Engineer",
"Full Stack Developer",
"Backend Engineer",
"Python Developer",
"Machine Learning Engineer",
"Next.js Portfolio",
"FastAPI",
"ERPNext",
],
authors: [{ name: profileData.fullName, url: profileData.githubUrl }],
creator: profileData.fullName,
alternates: {
canonical: "/",
},
icons: {
icon: "/favicon.svg",
},
openGraph: {
type: "website",
locale: "en_IN",
url: profileData.seo.siteUrl,
title: profileData.seo.siteTitle,
description: profileData.seo.description,
siteName: `${profileData.fullName} Portfolio`,
},
twitter: {
card: "summary_large_image",
title: profileData.seo.siteTitle,
description: profileData.seo.description,
},
robots: {
index: true,
follow: true,
},
};

export default function RootLayout({
children,
}: Readonly<{
children: React.ReactNode;
}>) {
const sameAsLinks = [profileData.githubUrl];
if (profileData.linkedinUrl) {
sameAsLinks.push(profileData.linkedinUrl);
}

const personJsonLd = {
"@context": "https://schema.org",
"@type": "Person",
name: profileData.fullName,
jobTitle: profileData.title,
url: profileData.seo.siteUrl,
email: `mailto:${profileData.email}`,
alumniOf: {
  "@type": "CollegeOrUniversity",
  name: "SRM Institute of Science and Technology",
},
sameAs: sameAsLinks,
knowsAbout: [
  "Software Engineering",
  "Backend Development",
  "Full Stack Development",
  "Python",
  "Machine Learning",
  "Enterprise Resource Planning",
],
};

return (
<html
  lang="en"
  className={`${inter.variable} ${jetbrainsMono.variable} dark`}
>
  <head>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
    />
  </head>
  <body className="min-h-screen bg-[#09090b] font-sans text-[#f8fafc] antialiased selection:bg-sky-400/25 selection:text-white">
    <AmbientGoldMotion />
    <Navbar />
    <main>{children}</main>
    <Footer />
    <ScrollToTop />
  </body>
</html>
);
}
