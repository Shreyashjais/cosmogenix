interface Props {
    highlights: string[];
  }
  
  function HighlightsSection({ highlights }: Props) {
    return (
      <section className=" ">
      <h2 className="text-2xl font-serif mb-8 text-[#2d2d2d] tracking-tight">Key Highlights</h2>

      <div className="grid grid-cols-1  gap-x-12 gap-y-6 px-6">
        {highlights.map((item: string) => (
          <div key={item} className="flex items-center gap-3 ">
            <span className=" h-1.5 w-1.5 rounded-full bg-brand shrink-0" /> 
            <span className="text-gray-500 text-md group-hover:text-[#2d2d2d] transition-colors">
              {item}
            </span>
          </div>
        ))}
      </div>
    </section>
    );
  }
  
  export default HighlightsSection;