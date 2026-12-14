import "@fontsource-variable/inter";
import "@fontsource-variable/playfair-display";
import "@fontsource-variable/noto-sans-devanagari";
import "../styles.css";
export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ segments?: string[] }>;
}) {
  return (
    <html lang={(await params).segments?.[0] === "mr" ? "mr" : "en"}>
      <body>{children}</body>
    </html>
  );
}
