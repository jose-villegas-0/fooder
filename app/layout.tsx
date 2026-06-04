import type { ReactNode } from "react";

export const metadata = {
  title: "Fooder",
  description: "Copiloto de (de)formulación regulatoria para LATAM",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
