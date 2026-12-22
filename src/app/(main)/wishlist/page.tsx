import Breadcrumbs from "@/components/general/breadcrumbs";
import WishlistContent from "@/components/wishlist/wishlistContent";



export const metadata = {
  title: "My Wishlist | Cosmogenix",
  description: "View your favourite skincare products at Cosmogenix.",
};

export default function WishlistPage() {
  return (
    <main className="min-h-screen bg-[#FFF9F2]">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "My Wishlist" },
          ]}
        />
        <WishlistContent />
      </section>
    </main>
  );
}
