import "./globals.css";

export const metadata = {
  title: "HONLG Walton Motorcycles & Parts",
  description: "B2B and B2C motorcycle and parts website with inquiries, product catalog, factory materials, videos, and PayPal-ready checkout.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" translate="no">
      <body>{children}</body>
    </html>
  );
}
