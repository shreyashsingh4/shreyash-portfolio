import { ProfileData } from "@/types";

export const profileData: ProfileData = {
fullName: "Shreyash Singh",
brandMark: "SS.",
title: "Software Engineer",
secondaryTitles: [
"Full Stack Developer",
"Backend Developer",
"AI/ML Enthusiast",
],
headline:
"Engineering intelligent systems, scalable applications and meaningful digital experiences.",
supportingText:
"Computer Science graduate with hands-on experience in backend engineering, full-stack development, enterprise applications and applied artificial intelligence.",
availability: "Open to Engineering Opportunities",
location: "India",
relocationNote:
"Open to Software Engineering, Backend Development, Full Stack Development and AI/ML roles — remote and relocation.",
email: "shreyash1479@gmail.com",
githubUrl: "https://github.com/shreyashsingh4",
linkedinUrl: "https://www.linkedin.com/in/shreyash-singh-1044a7284/",
resumePath: "/resume/Shreyash_Singh_Resume.pdf",
profileImagePath: "/images/profile/avatar.jpg",
summaryParagraphs: [
"I am a Computer Science and Engineering graduate from SRM Institute of Science and Technology, Kattankulathur with hands-on experience in software engineering, full-stack development, backend systems, enterprise applications and artificial intelligence.",
"My experience includes developing employee self-service platforms, customizing ERP systems, building RESTful APIs, designing database architectures and developing machine learning solutions for financial risk analysis, anomaly detection and sustainable computing.",
"I enjoy transforming complex problems into practical, scalable and user-friendly software solutions. My technical interests include Python development, backend architecture, distributed systems, cloud computing, full-stack engineering and applied artificial intelligence.",
"Alongside software development, I have contributed to academic research, participated in technical competitions and project exhibitions, and gained leadership experience through startup initiatives and university organizations. I am looking to contribute to engineering teams that value innovation, problem-solving, clean code and meaningful technology.",
],
highlights: [
{
  id: "cgpa",
  value: "8.44/10",
  label: "Academic CGPA",
  detail: "B.Tech CSE, SRMIST (First Class with Distinction)",
},
{
  id: "projects",
  value: "20+",
  label: "Featured Projects & Research",
  detail: "Full Stack, Enterprise & AI/ML",
},
{
  id: "internships",
  value: "2",
  label: "Technical Internships",
  detail: "Enterprise ERP & ML Anomaly Detection",
},
{
  id: "research",
  value: "2",
  label: "Academic Research Works",
  detail: "IJIRT Published & Accepted/Submitted",
},
],
seo: {
siteTitle: "Shreyash Singh | Software Engineer & Full Stack Developer",
description:
  "Shreyash Singh is a Computer Science graduate and software engineer specializing in backend development, full-stack applications, enterprise software, artificial intelligence and machine learning.",
siteUrl:
  process.env.NEXT_PUBLIC_SITE_URL || "https://shreyashsingh.vercel.app",
},
};
