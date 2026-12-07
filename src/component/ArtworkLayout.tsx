import { Menu } from "lucide-react";
import ComingSoonPage from "./ComingSoonPage";
import Navbar from "./Navbar";
import SmoothScroll from "./SmoothScroll";

export default function ArtworkLayout({ children }: { children: React.ReactNode }) {
  // Removed scroll-smooth.
  // Note: Refactored 'any' to 'React.ReactNode' for strict TypeScript typing.
  return (

    <section className="w-screen h-screen overflow-hidden relative bg-black">
      {/* <div
        className="absolute inset-0 opacity-[0.05] pointer-events-none z-0"
        style={{
          backgroundImage: "radial-gradient(#ffffff 20%, transparent 20%)",
          backgroundSize: "10px 10px"
        }}
      /> */}
      {children}
      {/* <ComingSoonPage /> */}

    </section>
  );
}