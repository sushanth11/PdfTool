
import "./globals.css";

export const metadata = {
  title: "PDF Tools",
  description: "Simple PDF tools MVP",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "sans-serif", padding: 24 }}>
        {children}
      </body>
    </html>
  );
}
