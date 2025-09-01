import Navbar from "./components/Navbar";
import "./globals.css";
import Script from "next/script";

export const metadata = {
  title: "School Directory",
  description: "A simple school management app",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="d-flex flex-column min-vh-100">
        <Navbar />

        <main className="container flex-grow-1 py-4">{children}</main>

        <footer className="bg-dark text-white text-center py-3 mt-auto">
          <p className="mb-0">&copy; {new Date().getFullYear()} School Directory</p>
        </footer>

        {/* Load Bootstrap JS client-side only */}
        <Script
          src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
