import Image from "next/image";
import { Source_Sans_3, Quicksand } from "next/font/google";

const souceSans = Source_Sans_3({
  variable: "--font-source-sans",
});

const quicksand = Quicksand({
  variable: "--font-quicksand",
});

export default function Home() {
  return (
    <div className={`${souceSans.className} ${quicksand.className}`}>
      <p>start here</p>
    </div>
  );
}
