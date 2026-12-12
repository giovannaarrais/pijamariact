import type { Metadata } from "next";
import "./styles/globals.css";

export const metadata: Metadata = {
  title: "Pijamariact",
  description: "Pijamaria CT",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br">
      <head>  
        <link rel="icon" type="image/png" href="../public/favicon.png" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
