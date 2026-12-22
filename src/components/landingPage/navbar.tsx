
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { menuLinks } from "@/utils/constant";
import dynamic from "next/dynamic";
import { MdOutlineShoppingCart } from "react-icons/md";
import { useCartStore } from "@/store/cartStore";
import { FaBars, FaHeart } from "react-icons/fa6";


const MobileSidebar = dynamic(() => import("./mobileSidebar"), {
  ssr: false,
});

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  const linkClass = (path: string) =>
    `
    relative cursor-pointer transition-colors duration-200
    ${
      isActive(path)
        ? "text-brand font-semibold"
        : "text-gray-500 hover:text-brand"
    }
    `;

  const { getTotalItems } = useCartStore();

  return (
    <nav className="sticky w-full max-w-8xl mx-auto top-0 z-50 flex flex-col shadow-sm border-b border-[#FFF9F2]">
      <div className="bg-brand flex justify-center text-center items-center text-sm p-1 font-medium tracking-[0.2em] text-white">
        FREE SHIPPING ON ORDERS ABOVE ₹999
      </div>

      <div className="w-full mx-auto px-4 lg:px-10 xl:px-10 bg-[#FFFFFE] flex items-center justify-between h-14 lg:h-18">
        {/* Logo */}
        <div className="flex items-center gap-6">
          <Link href="/">
            <button className="flex items-center gap-2 cursor-pointer">
              <span className="font-header tracking-widest uppercase text-lg text-[#2d2d2d] font-semibold">
                Cosmogenix
              </span>
            </button>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden xl:flex text-sm items-center gap-6 2xl:gap-10 font-medium">
          {menuLinks.map(({ label, href }) => (
            <Link key={href} href={href} className={linkClass(href)}>
              {label}
            </Link>
          ))}
        </div>


        <div className="hidden xl:flex items-center gap-5 text-gray-700">
          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="group cursor-pointer relative"
          >
            <FaHeart className="text-[20px] text-brand transition" />
          </Link>
          <Link
            href="/cart"
            aria-label="Cart"
            className="group cursor-pointer relative"
          >
            <MdOutlineShoppingCart className="text-2xl text-brand transition" />

            {getTotalItems() > 0 && (
              <span className="absolute -top-2 -right-2 bg-brand text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full shadow-sm animate-in fade-in zoom-in duration-300">
                {getTotalItems()}
              </span>
            )}
          </Link>
        </div>

        <div className="flex gap-4 items-center xl:hidden">
          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="group cursor-pointer relative"
          >
            <FaHeart className="text-[20px] text-brand transition" />
          </Link>

          {/* Cart */}
          <Link
            href="/cart"
            aria-label="Cart"
            className="group cursor-pointer relative"
          >
            <MdOutlineShoppingCart className="text-2xl text-brand transition" />

            {getTotalItems() > 0 && (
              <span className="absolute -top-2 -right-2 bg-brand text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full shadow-sm animate-in fade-in zoom-in duration-300">
                {getTotalItems()}
              </span>
            )}
          </Link>

          {/* Mobile Menu */}
          <button
            className="xl:hidden text-xl cursor-pointer"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <FaBars className="text-brand" />
          </button>
        </div>
      </div>

      <MobileSidebar
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        pathname={pathname}
      />
    </nav>
  );
}
