"use client";

import { useState } from "react";
import { FaChevronDown } from "react-icons/fa6";

type FAQItem = {
  question: string;
  answer: string;
};

type FAQProps = {
  data: FAQItem[];
};

export default function FAQ({ data }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);


  return (
    <div className="mx-auto w-full divide-y divide-black/5"> 
      {data?.map((faq, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={index} className="py-2">
            <button
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="w-full flex justify-between items-center py-4 text-left group"
            >
              <span className="text-lg font-medium text-[#2d2d2d] transition-colors ">
                {faq.question}
              </span>
              <FaChevronDown
                className={`transition-transform duration-500 cursor-pointer text-[#2d2d2d]/50 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <div className={`grid transition-all duration-500 ease-in-out ${
                isOpen ? "grid-rows-[1fr] opacity-100 mb-4" : "grid-rows-[0fr] opacity-0"
              }`}>
              <div className="overflow-hidden">
                <p className="text-[#2d2d2d]/70 leading-relaxed max-w-prose">
                  {faq.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}