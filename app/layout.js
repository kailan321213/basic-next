import "./globals.css";

export const metadata = {
  title: "Basic Next",
  description: "A Lipscomb-inspired landing page with email login and Neon storage."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
