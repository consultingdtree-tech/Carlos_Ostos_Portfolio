import { Inter, Orbitron } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const orbitron = Orbitron({ subsets: ["latin"], variable: "--font-orbitron", weight: ["400", "600", "700", "900"] });

export const metadata = {
  title: "Carlos Ostos | Data Engineer & BI",
  description: "Portafolio web de Carlos Ostos, Ingeniero de Datos, Analista de Datos y Business Intelligence.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className={`${inter.variable} ${orbitron.variable}`}>
        {children}
      </body>
    </html>
  );
}
