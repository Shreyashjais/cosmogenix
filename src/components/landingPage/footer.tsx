

import { contactInfo, footerLinks, socialIcons } from "@/utils/constant";
import Link from "next/link";
import { FaHeart } from "react-icons/fa6";

export default function Footer() {
 


  return (
    <footer className="bg-[#FAF9F6] border-t border-zinc-200 text-zinc-800 py-16 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div className="flex flex-col space-y-6">
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer group">
              <span className="font-serif font-header tracking-widest uppercase text-lg text-[#2d2d2d] font-semibold">
                Cosmogenix
              </span>
            </div>
          </Link>
          <p className="text-sm leading-relaxed text-gray-500 max-w-xs">
            Redefining modern elegance through science-backed skincare. Your
            journey to a radiant, youthful glow starts here.
          </p>

          <div className="space-y-3 text-sm text-gray-500">
            {contactInfo.map(({ icon: Icon, text }, index) => (
              <p key={index} className="flex items-center gap-3">
                <Icon className="text-gray-500" />
                <span className="">{text}</span>
              </p>
            ))}
          </div>

          <div className="flex gap-4 pt-2">
            {socialIcons.map((item, index) => (
              <button
                key={index}
                className="w-9 h-9 cursor-pointer rounded-full border border-zinc-200 text-zinc-900 flex items-center justify-center text-md hover:bg-zinc-900 hover:text-white transition-all duration-300"
              >
                {item.icon}
              </button>
            ))}
          </div>
        </div>

        {footerLinks.map((section, index) => (
          <div key={index} className="flex flex-col space-y-5">
            <h3 className="text-zinc-900 font-medium text-sm tracking-widest uppercase">
              {section.title}
            </h3>
            <ul className="space-y-3">
              {section.links.map((link, idx) => (
                <li key={idx}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-500 hover:text-brand transition-all duration-300 block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

   
      </div>

      <div
        className="mt-16 pt-8 border-t border-zinc-200 max-w-7xl mx-auto flex flex-col
      md:flex-row justify-between items-center text-[11px] tracking-widest uppercase text-gray-500"
      >
        <p>© 2026 Cosmogenix. Curated with excellence.</p>
        <div className="mt-4 md:mt-0 flex items-center gap-4">
          <span className="flex items-center gap-1.5 ml-4">
            Made with <FaHeart className="text-brand" />
            in India
          </span>
        </div>
      </div>
    </footer>
  );
}
