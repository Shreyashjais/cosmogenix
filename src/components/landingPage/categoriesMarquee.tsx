import Image from "next/image";
import Link from "next/link";

const categories = [
  { name: "Skin", image: "/assets/categories/skin.png" },
  { name: "Face", image: "/assets/categories/face.png" },
  { name: "Lips", image: "/assets/categories/lips.png" },
  { name: "Eyes", image: "/assets/categories/eyes.png" },
  { name: "Nails", image: "/assets/categories/nails.png" },
];

// Repeated so one group is wide enough to fill large screens
const items = [...categories, ...categories];

export default function CategoryMarquee() {
  return (
    <section className="w-full overflow-hidden bg-[#FFF9F2] py-10 lg:py-14">
      

      <div className="category-marquee">
        <div className="category-marquee-track">
          {[0, 1].map((group) => (
            <div
              key={group}
              className="category-marquee-group"
              aria-hidden={group === 1}
            >
              {items.map((category, index) => {
                const isCopy = group === 1 || index >= categories.length;

                return (
                 <Link
  key={`${group}-${index}`}
  href="/products"
  tabIndex={isCopy ? -1 : undefined}
  aria-hidden={isCopy}
  className="group relative block shrink-0 w-72 h-44 sm:w-96 sm:h-56 lg:w-120 lg:h-72 overflow-hidden rounded-2xl bg-[#f2eae2] border border-[#e8ddd7]"
>
  <Image
    src={category.image}
    alt={category.name}
    fill
    sizes="(max-width: 640px) 288px, (max-width: 1024px) 384px, 480px"
    className="object-cover transition-transform duration-700 group-hover:scale-105"
  />
                  
                  </Link>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}