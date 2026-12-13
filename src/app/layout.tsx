import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EduBridgeAI | SDG 4 Inclusive AI Study Companion",
  description:
    "Low-bandwidth friendly AI Study Tutor, Course Progress Dashboard, and Personalized Resource Recommender for urban and rural college students.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
