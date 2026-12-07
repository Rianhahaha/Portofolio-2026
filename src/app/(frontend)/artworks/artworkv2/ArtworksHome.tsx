"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import ArtworkButton from "@/component/artwork/ArtworkButton";
import { Menu } from "lucide-react";
import ColorfulBg from "@/component/artwork/ColorfulBg";
import ArtworkArrow from "@/component/artwork/ArtworkArrow";
import { useRouter } from "next/navigation";

interface MenuItem {
  id: number;
  label: string;
  href: string;
}

export default function ArtworksHome() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const menuItems: MenuItem[] = [
    { id: 1, label: "MY PIXIV", href: "#" },
    { id: 2, label: "GALLERY", href: "#recent-artwork" },
    { id: 3, label: "COMMISSIONS", href: "#" },
    { id: 4, label: "ABOUT ME", href: "#" },
  ];
  const nav = useRouter();

  const baseTransition = {
    type: "spring",
    stiffness: 400,
    damping: 15,
  } as any;

  return (
    <section className="w-screen h-screen relative bg-[#0F1223]">
      <div className="absolute size-full bg-linear-to-t from-black via-[#06070E]/60 to-transparent pointer-events-none" />
      <div className="w-[70%] h-screen overflow-hidden">
        <div className="h-full w-full ">
          <img
            className="size-full object-cover object-top-right"
            src="/artwork/miku-hero-full.png"
            alt=""
          />
        </div>
      </div>
    </section>
  );
}
