import "./globals.css";
import Link from "next/link";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <nav style={navStyle}>
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/contact">Contact</Link>
        </nav>

        <main style={mainStyle}>{children}</main>
      </body>
    </html>
  );
}

const navStyle = {
  display: "flex",
  gap: "20px",
  padding: "20px",
  justifyContent: "center",
};

const mainStyle = {
  maxWidth: "1100px",
  margin: "40px auto",
};
