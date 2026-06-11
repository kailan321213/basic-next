import "./globals.css";

export const metadata = {
  title: "Lipscomb Bison Demo",
  description: "A simple Lipscomb-inspired Next.js demo."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
