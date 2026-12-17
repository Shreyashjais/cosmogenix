"use client";

import Link from "next/link";
import { FaCheckCircle, FaShoppingBag} from "react-icons/fa";

function page() {
  return (
    <div className="min-h-[70vh] my-4 flex items-center justify-center px-4 md:px-6 lg:px-8 max-w-7xl w-full mx-auto">
      <div className="bg-[#fbf6f1] border border-[#e8dfd7] shadow-sm rounded-[2.5rem] p-8 md:p-16 w-full max-w-2xl text-center flex flex-col items-center gap-6">
        <div className="relative">
          <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-inner border border-[#e8dfd7]">
            <FaCheckCircle className="text-brand text-5xl animate-in zoom-in duration-500" />
          </div>
        </div>
        <div className="space-y-4">
          <h2 className="text-3xl font-header md:text-4xl font-bold text-[#2d2d2d] tracking-tight">
            Order Successfully Placed!
          </h2>
          <div className="flex flex-col items-center gap-3 text-[#8D92A7]">
            <p className="text-base md:text-lg font-medium leading-relaxed max-w-md">
              Thank you for choosing Cosmogenix. Your order is being processed 
              and will be ready within <span className="text-brand font-bold">3-6 hours</span>.
            </p>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 w-full mt-4">
          <Link href="/collections" className="w-full">
            <button className="w-full px-8 py-4 bg-brand text-white rounded-xl font-semibold text-sm tracking-widest uppercase transition-all duration-300 active:scale-95 hover:shadow-lg hover:shadow-brand/20 flex items-center justify-center gap-2 cursor-pointer">
              <FaShoppingBag className="text-xs" />
              Continue Shopping
            </button>
          </Link>
        </div>
        <p className="text-xs text-[#8D92A7] mt-4">
          Need help with your order? <Link href="/contact" className="text-brand font-bold hover:underline">Contact Support</Link>
        </p>
      </div>
    </div>
  );
}

export default page;