import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Candidate Skill Verifier – Verify Developer Skills Instantly",
  description: "Analyze GitHub repos, detect copy-pasted code, and verify claimed contributions. Built for technical recruiters and hiring managers."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="f10a7a53-b4f2-487a-8530-0f02ab42daac"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
