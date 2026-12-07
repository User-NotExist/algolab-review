import type { Metadata } from "next";
import Nav from "@/components/Nav";
import "highlight.js/styles/github-dark.css";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "AlgoLab Final — Study Guide & Cheat Sheet",
    template: "%s · AlgoLab Final",
  },
  description:
    "38 past Algorithm Lab final-exam tasks with key ideas, samples and tested C++ solutions, plus a C++ cheat sheet.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Nav />
        <main id="main" className="container" tabIndex={-1}>
          {children}
        </main>
        <footer className="footer">
          Study material for the Algorithm Lab final. Solutions pass every sample in the original task PDFs.
        </footer>
      </body>
    </html>
  );
}
