import Image from "next/image";
import Link from "next/link";

interface CategoryCardProps {
  label: string;
  href: string;
  src: string;
}

const CategoryCard = ({ label, href, src }: CategoryCardProps) => {
  return (
    <Link
      href={href}
      className="group relative block overflow-hidden rounded-2xl bg-zinc-100"
    >
      <div className="relative  w-full overflow-hidden">
        <Image
          src={src}
          alt={label}
          width={400}
          height={400}
          loading="lazy"
          className="w-full h-[200px] lg:h-[280px] object-cover transition-transform duration-500 group-hover:scale-115"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
      </div>
      <div className="absolute bottom-6 left-0 w-full text-center">
        <span className="text-sm font-medium tracking-[0.2em] text-white transition-all duration-500 group-hover:tracking-[0.3em]">
          {label}
        </span>
        <div className="mx-auto mt-2 h-px w-0 bg-white/70 transition-all duration-500 group-hover:w-12" />
      </div>
    </Link>
  );
};

export default CategoryCard;
